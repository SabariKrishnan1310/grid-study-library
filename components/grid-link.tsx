import NextLink from "next/link";
import type { ComponentProps } from "react";

// The static library contains hundreds of routes. Fetch a destination when it
// is opened so a reader does not download unrelated pages and their styles.
export default function GridLink(props: ComponentProps<typeof NextLink>) {
  return <NextLink {...props} prefetch={false} />;
}
