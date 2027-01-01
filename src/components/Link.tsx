import { Link as RouterLink, type LinkProps } from 'react-router-dom';

/** "/projects?x=1" -> "/projects/?x=1". GitHub Pages redirects URLs without the slash. */
export function withSlash(to: string): string {
  const [, path, rest] = /^([^?#]*)(.*)$/.exec(to)!;
  return path.startsWith('/') && !path.endsWith('/') ? `${path}/${rest}` : to;
}

export default function Link({ to, ...props }: Omit<LinkProps, 'to'> & { to: string }) {
  return <RouterLink to={withSlash(to)} {...props} />;
}
