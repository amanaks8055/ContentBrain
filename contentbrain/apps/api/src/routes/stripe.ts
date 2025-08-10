import { Router, Request, Response } from 'express'
import Stripe from 'stripe'
import { prisma } from '../services/prisma'
import { AuthedRequest } from '../middleware/requireAuth'
import { PRICES } from '../utils/pricing'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, { apiVersion: '2024-06-20' })
const router = Router()

router.post('/checkout', async (req: AuthedRequest, res: Response) => {
  const { planKey } = req.body as { planKey: keyof typeof PRICES }
  const priceId = PRICES[planKey]
  if (!priceId) return res.status(400).json({ error: 'Unknown plan' })

  const user = await prisma.user.findUnique({ where: { id: req.user!.id } })
  let stripeCustomerId = user?.stripeCustomerId
  if (!stripeCustomerId) {
    const customer = await stripe.customers.create({ email: user!.email })
    stripeCustomerId = customer.id
    await prisma.user.update({ where: { id: user!.id }, data: { stripeCustomerId } })
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer: stripeCustomerId,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.FRONTEND_URL}/dashboard`,
    cancel_url: `${process.env.FRONTEND_URL}/`,
    metadata: { planKey },
  })
  res.json({ url: session.url })
})

router.post('/portal', async (req: AuthedRequest, res: Response) => {
  const user = await prisma.user.findUnique({ where: { id: req.user!.id } })
  if (!user?.stripeCustomerId) return res.status(400).json({ error: 'No customer' })
  const portal = await stripe.billingPortal.sessions.create({
    customer: user.stripeCustomerId,
    return_url: `${process.env.FRONTEND_URL}/dashboard`
  })
  res.json({ url: portal.url })
})

export async function handleStripeWebhook(req: Request, res: Response) {
  const sig = req.headers['stripe-signature'] as string
  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(req.body as any, sig, process.env.STRIPE_WEBHOOK_SECRET as string)
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      const custId = session.customer as string
      const subscriptionId = session.subscription as string
      const customer = await stripe.customers.retrieve(custId)
      const email = (customer as any).email as string
      if (email) {
        const user = await prisma.user.findUnique({ where: { email } })
        if (user) {
          await prisma.user.update({ where: { id: user.id }, data: { stripeCustomerId: custId } })
          await prisma.subscription.upsert({
            where: { userId: user.id },
            update: { stripeSubscriptionId: subscriptionId, status: 'active' },
            create: { userId: user.id, stripeSubscriptionId: subscriptionId, status: 'active' }
          })
        }
      }
      break
    }
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription
      const user = await prisma.user.findFirst({ where: { stripeCustomerId: sub.customer as string } })
      if (user) {
        await prisma.subscription.upsert({
          where: { userId: user.id },
          update: { stripeSubscriptionId: sub.id, status: sub.status },
          create: { userId: user.id, stripeSubscriptionId: sub.id, status: sub.status }
        })
      }
      break
    }
  }

  res.json({ received: true })
}

export default router