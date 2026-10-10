type ThuocTinh = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

// outside links open in a new tab, nobody should lose their page over a Drive folder
export default function LienKetNgoai({ href, className, children }: ThuocTinh) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}
