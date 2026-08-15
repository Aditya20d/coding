import { NavLink } from "react-router"
import { GithubSvg, DicordSvg, twitterSvg, redditSvg } from "./svg"
export default function Navbar() {
  const Links = [
    {
      name: "SmartContract",
      link: "/SmartContract"
    },
    {
      name: "Services",
      link: "/Services"
    },
    {
      name: "Solution",
      link: "/Solution"
    },
    {
      name: "Roadmap",
      link: "/Roadmap"
    },
    {
      name: "WhitePaper",
      link: "/WhitePaper"
    }
  ]

  const NavSvg = [
    {
      name: "github",
      link: "/github",
      svg: GithubSvg
    },
    {
      name: "reddit",
      link: "/reddit",
      svg: redditSvg
    },
    {
      name: "twitter",
      link: "/twitter",
      svg: twitterSvg
    },
    {
      name: "discord",
      link: "/discord",
      svg: DicordSvg
    }

  ]



  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50">
        <div className="container mx-auto px-4">

      
        <nav className="bg-transparent flex min-h-18 items-center justify-between ">
          <div className="text-white font-bold">
            Serendale
          </div>
          <div className="text-neutral-400 font-semibold flex justify-between w-110">
            {Links.map((link,index) => {
              return <NavLink key={index} to={link.link}>{link.name}</NavLink>
            })}
          </div>
          <div className="text-white flex justify-between w-22 " >
            {NavSvg.map((link, index) => {
              return <NavLink key={index} to={link.link}>{link.svg}</NavLink>
            })}

          </div>

        </nav>
        </div>
      </header>
    </>
  )
}