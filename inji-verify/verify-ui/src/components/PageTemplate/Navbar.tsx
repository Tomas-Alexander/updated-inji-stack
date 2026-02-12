import { useNavigate } from "react-router-dom";
import NavLogo from "../../assets/defaultTheme/logo.svg";

const Navbar = () => {
    const navigate = useNavigate();

    return (
        <header className="bg-white shadow-sm">
            {/* <OfficialHeader /> */}
            <div className="container mx-auto flex items-center justify-between px-4 py-2">
                <img
                    src={NavLogo}
                    alt="logo"
                    width={180}
                    onClick={() => navigate("/")}
                    className="cursor-pointer select-none"
                />

                {/* Placeholder para futuros elementos del lado derecho */}
                {/* <div className="flex items-center gap-4">
              <Button
                size='small'
                variant='text'
                onClick={() => navigate('/help')}
              >
                Preguntas frecuentes
              </Button>
              <LinksOfInterest dark={dark} />
              <LanguageSelector />
            </div> */}
            </div>
        </header>
    );
};

export default Navbar;
