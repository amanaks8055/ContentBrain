import { google } from 'googleapis'
import { createReadStream } from 'node:fs'

export async function uploadToDrive(localPath: string, fileName: string): Promise<{ id: string; url: string }> {
  const auth = new google.auth.JWT(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    undefined,
    (process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
    ['https://www.googleapis.com/auth/drive']
  )
  const drive = google.drive({ version: 'v3', auth })
  const file = await drive.files.create({
    requestBody: { name: fileName, parents: process.env.GOOGLE_DRIVE_FOLDER_ID ? [process.env.GOOGLE_DRIVE_FOLDER_ID] : undefined },
    media: { mimeType: 'video/mp4', body: createReadStream(localPath) },
    fields: 'id, webViewLink, webContentLink'
  })

  const fileId = file.data.id as string

  // Make it readable if needed
  await drive.permissions.create({ fileId, requestBody: { role: 'reader', type: 'anyone' } })
  const info = await drive.files.get({ fileId, fields: 'webContentLink' })
  const url = info.data.webContentLink || ''
  return { id: fileId, url }
}