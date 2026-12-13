import type { Metadata } from 'next'
import { DownloadPage, downloadMetadata } from '@/components/download-page'

// GitHub is asked for the newest release at most every 10 minutes.
export const revalidate = 600
export const metadata: Metadata = downloadMetadata('en')

export default function Page() {
  return <DownloadPage lang="en" />
}
