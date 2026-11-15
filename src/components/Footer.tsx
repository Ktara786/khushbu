export function Footer({ text }: { text: string }) {
  return <footer className="py-8 text-center text-sm text-muted">© {new Date().getFullYear()} {text}</footer>;
}
