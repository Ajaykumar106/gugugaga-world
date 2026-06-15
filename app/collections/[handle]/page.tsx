import { redirect } from 'next/navigation';
import { Metadata } from 'next';

export async function generateMetadata(props: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await props.params;
  const formattedHandle = handle.charAt(0).toUpperCase() + handle.slice(1).replace('-', ' ');
  return {
    title: `${formattedHandle} Collection - Gugugaga World`,
    description: `Shop the best ${formattedHandle} at Gugugaga World. Premium quality, expertly crafted.`,
  };
}

export default async function CollectionHandlePage(props: { params: Promise<{ handle: string }> }) {
  const { handle } = await props.params;
  const formattedHandle = handle.charAt(0).toUpperCase() + handle.slice(1).replace('-', ' ');
  redirect(`/collections?category=${encodeURIComponent(formattedHandle)}`);
}
