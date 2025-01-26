import Image from "next/image";
import Link from "next/link";
interface LogoProps extends React.ComponentPropsWithoutRef<"div"> {}

const Logo = (props: LogoProps) => {
  return (
    <div 
      {...props}
    className={`mb-1 flex items-center ${props.className}`}>
      <Link href="/">
        <Image
          src="/assets/logo/spellbook.png"
          width={50}
          height={50}
          alt="ctt-logo"
          className="rounded-md"
        />
      </Link>
      <h1 className="text-black ml-3 text-xl font-inter font-bold">EE Books</h1>
      {/* <h1 className="text-black ml-3 text-xl font-inter font-medium">Cyber Dynamics Consultation</h1> */}
    </div>
  );
};

export default Logo;
