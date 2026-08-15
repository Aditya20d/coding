import Container from "../components/Container"
import Svg from "../components/Svg"
import { Link } from "react-router"
export default function Navbar() {

  const link_1 = [
    { name: "Products", href: "/Products" },
    { name: "Solutions", href: "/Solutions" },
    { name: "Enterprize", href: "/Enterprise" },
    { name: "Pricing", href: "/Pricing" }
  ]


  const link_2 = [
    { name: "Contact Sales", href: "/ContactSales" },
    { name: "Get apps", href: "/Getapps" },
    { name: "Sign up", href: "/Sign up" },
    { name: "Log in", href: "/Login" }
  ]
  return (
    <>
      <nav>
        <Container >
          <div className="flex items-center gap-12 h-16">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 p-2"><Svg></Svg></span>
            <span className="text-2xl font-bold">Dropbox</span>
          </div>
          <div className="flex items-center justify-between flex-1">
            <div>
              <ul className="flex items-center gap-5 font-medium">
                {link_1.map((link, index) => {
                  if (link.name === "Products" || link.name === "Solutions") {
                    return <li key={index}><Link className="flex items-center gap-1" to={link.href}><span>{link.name}</span><span><svg fill="none" viewBox="0 0 24 24" class="dig-UIIcon dig-UIIcon--small" width="16" height="16" role="presentation" focusable="false"><path stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5" d="m5.25 9.25 6.5 6.25 6.5-6.25" vector-effect="non-scaling-stroke"></path></svg></span></Link></li>
                  } else {
                    return <li key={index}><Link to={link.href}>{link.name}</Link></li>
                  }
                })}
              </ul>
            </div>
            <div className="flex  items-center gap-5">
              <div>
                <svg fill="none" viewBox="0 0 24 24" class="dig-UIIcon dig-UIIcon--standard" width="24" height="24" role="presentation" focusable="false"><path fill="currentColor" d="M11.75 4C6.535 4 4 6.535 4 11.75s2.535 7.75 7.75 7.75 7.75-2.535 7.75-7.75S16.965 4 11.75 4m5.714 4.5H14.87a9.2 9.2 0 0 0-.623-2.711A4.45 4.45 0 0 1 17.464 8.5M18 11.75q.003.88-.133 1.75H14.97c.022-.579.03-1.167.03-1.75s-.008-1.171-.03-1.75h2.897q.136.87.133 1.75M11.75 18c-.616 0-1.3-.41-1.598-3h3.196c-.298 2.59-.982 3-1.598 3m-1.712-4.5c-.024-.524-.038-1.1-.038-1.75s.014-1.226.038-1.75h3.424c.024.524.038 1.1.038 1.75s-.014 1.226-.038 1.75zM5.5 11.75q-.003-.88.133-1.75H8.53c-.022.579-.03 1.167-.03 1.75s.008 1.171.03 1.75H5.633a11 11 0 0 1-.133-1.75m6.25-6.25c.616 0 1.3.41 1.598 3h-3.196c.298-2.59.982-3 1.598-3m-2.497.289A9.2 9.2 0 0 0 8.63 8.5H6.036a4.45 4.45 0 0 1 3.217-2.711M6.036 15H8.63c.07.93.28 1.844.624 2.711A4.45 4.45 0 0 1 6.036 15m8.21 2.711A9.2 9.2 0 0 0 14.87 15h2.594a4.45 4.45 0 0 1-3.217 2.711" vector-effect="non-scaling-stroke"></path></svg>
              </div>
              <ul className="flex  items-center gap-5 text-neutral-700">
                {link_2.map((link, index) => {
                  if (link.name === "Get apps") {
                    return <li key={index}><Link className="flex items-center gap-1"  to={link.href}><span>{link.name}</span><span><svg fill="none" viewBox="0 0 24 24" class="dig-UIIcon dig-UIIcon--small" width="16" height="16" role="presentation" focusable="false"><path stroke="currentColor" stroke-miterlimit="10" stroke-width="1.5" d="m5.25 9.25 6.5 6.25 6.5-6.25" vector-effect="non-scaling-stroke"></path></svg></span></Link></li>
                  } else {
                    return <li key={index}><Link to={link.href}>{link.name}</Link></li>
                  }
                })}
              </ul>
              <button className="bg-blue-600 rounded-xl text-white font-medium px-4 py-2">Get started</button>

            </div>
          </div>
          </div>
        </Container>

      </nav>
    </>
  )
}