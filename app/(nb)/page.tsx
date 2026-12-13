import type { Metadata } from 'next'
import { HomePage, homeMetadata } from '@/components/home-page'

export const metadata: Metadata = homeMetadata('nb')

export default function Page() {
  return <HomePage lang="nb" />
}
