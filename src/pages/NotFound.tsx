import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { Logo } from "@/components/logo/Logo";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#F7F3EB] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <Logo size="xl" variant="light" />
        </div>
        <h1 className="font-baloo font-bold text-6xl text-[#135B38]">404</h1>
        <p className="font-baloo font-bold text-xl text-[#332010] mt-3">
          Cette destination n'existe pas
        </p>
        <p className="text-sm text-[#332010]/60 mt-2 leading-relaxed">
          La page que vous cherchez a peut-être été déplacée. Revenez à
          l'accueil pour continuer votre exploration du Cameroun.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#FF7A00] text-white font-montserrat font-bold text-sm px-8 py-3.5 rounded-full mt-8 active:scale-95 transition-transform min-h-[52px]"
        >
          <Compass className="w-4 h-4" />
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
