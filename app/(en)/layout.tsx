import { RootShell, sharedMetadata } from '@/components/root-shell'

export { viewport } from '@/components/root-shell'
export const metadata = sharedMetadata

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="en">{children}</RootShell>
}
