import { redirect } from 'next/navigation';
import { Metadata } from 'next';

export async function generateMetadata(props: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await props.params;
  const formattedHandle = handle.charAt(0).toUpperCase() + handle.slice(1).replace(/-/g, ' ');
  return {
    title: `${formattedHandle} Collection - Gugu Gaga World`,
    description: `Shop the best ${formattedHandle} at Gugu Gaga World. Premium quality, expertly crafted.`,
  };
}

export default async function CollectionHandlePage(props: { params: Promise<{ handle: string }> }) {
  const { handle } = await props.params;
  const formattedHandle = handle.charAt(0).toUpperCase() + handle.slice(1).replace(/-/g, ' ');
  redirect(`/collections?category=${encodeURIComponent(formattedHandle)}`);
}
