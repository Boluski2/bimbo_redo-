const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-accent flex items-center justify-center">
              <span className="text-primary font-bold text-xl">BO</span>
            </div>
            <span className="font-semibold text-lg">Bimbo Oyedotun</span>
          </div>
          <p className="text-primary-foreground/80 mb-2">
            Financial Expert & Wealth Advisor
          </p>
          <p className="text-primary-foreground/60 text-sm">
            © {new Date().getFullYear()} Bimbo Oyedotun. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
