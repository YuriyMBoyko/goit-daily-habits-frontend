
type MainLayoutProps = {
  children: React.ReactNode;
};

export default async function RootLayout({ children }: MainLayoutProps) {
  return (
    <>
      {children}
    </>
  );
}
