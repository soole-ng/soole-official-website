"use client"
import Link from "next/link"
import { companyLinks, contactDetails, moreLinks, socialLinks } from "@/utils/constants"
import Image from "next/image"
import { motion } from "framer-motion"
import { Icons } from "./icons"

export default function Footer({
  hideFooter = false,
}: {
  hideFooter?: boolean
}) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="brand-width my-12 flex lg:flex-row flex-col justify-between">
          {!hideFooter && (
            <motion.h6
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-black font-source-serif max-w-[300px] lg:max-w-[600px] mb-[150px] sm:mb-0 text-[22.25px] leading-[25.25px] lg:leading-[70px] lg:text-[50px]"
            >
              Experience Nigeria's first affordable intercity travel platform, designed with local solutions for local
              challenges
            </motion.h6>
          )}
        </div>
        <footer className="bg-[#0e1414] relative py-8 md:py-10">
          {/* Footer illustration image */}
          <div className="w-full relative">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Image
                src={"/images/footer.png"}
                alt="footer image"
                height={707.6474609375}
                width={524}
                className="absolute -top-[200px] sm:-top-[250px] md:-top-[300px] lg:-top-[350px] right-0 w-[200px] sm:w-[300px] md:w-[400px] lg:w-[524px] h-auto object-contain"
              />
            </motion.div>
          </div>
          <div className="brand-width mt-8 md:mt-2">
            <div className="md:flex md:items-start md:space-x-12">
              <div className="">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="font-source-serif text-[20.57px] max-w-[186px] lg:max-w-[613px] lg:text-[61px] leading-tight text-emerald-50"
                >
                  Save on your travel costs, get ready to go!
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="mt-6 flex flex-row gap-4 flex-wrap justify-start"
                >
                  <a
                    href="https://apps.apple.com/ng/app/soole-ng/id6796917558"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[12px] flex gap-2 items-center py-1.5 px-3 md:px-4 md:py-2 border-[#E5E7EB] border bg-black cursor-pointer transition-all duration-300 hover:bg-neutral-900 active:scale-95"
                  >
                    <Icons.appleIcon className="size-4 md:size-8" />
                    <div className="text-start">
                      <span className="block font-light text-[8px] md:text-xs text-white leading-tight">
                        Download on the
                      </span>
                      <span className="block font-semibold text-[11px] md:text-[14px] text-white leading-tight">
                        App Store
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://play.google.com/store/apps/details?id=ng.soole.soole_app&pcampaignid=web_share"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-[12px] flex gap-2 items-center py-1.5 px-3 md:px-4 md:py-2 border-[#E5E7EB] border bg-black cursor-pointer transition-all duration-300 hover:bg-neutral-900 active:scale-95"
                  >
                    <Icons.playstore className="size-4 md:size-8" />
                    <div className="text-start">
                      <span className="block font-light text-[8px] md:text-xs text-white leading-tight">
                        GET IT ON
                      </span>
                      <span className="block font-semibold text-[11px] md:text-[14px] text-white leading-tight">
                        Google Play
                      </span>
                    </div>
                  </a>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Main footer columns */}
          <div className="border-[#1b2626]">
            <div className="max-w-7xl mx-auto px-6 py-8 md:py-10 text-sm text-[#FFFFFF]">
              <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="md:col-span-6"
                >
                  <Icons.logo />
                  <p className="mt-6 text-sm text-justify leading-[150%] text-[#FFFFFF] max-w-[441px]">
                    Soole is a peer-to-peer intercity ride-sharing platform that connects travelers with verified
                    private drivers heading in the same direction. We offer a safer, more affordable, and eco-friendly
                    way to travel across Nigeria—bringing structure to informal transport while building a trusted
                    community of passengers and drivers.
                  </p>

                  <p className="mt-6 text-sm text-[#FFFFFF]">Travel smart. Travel safe. Travel together.</p>

                  <div className="mt-5 lg:inline hidden max-w-xs opacity-20">
                    <svg viewBox="0 0 200 60" className="w-full text-emerald-800" fill="none" aria-hidden>
                      <path
                        d="M10 40c15-20 35-20 55-20s35 0 50 10 40 10 55 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  className="md:col-span-2"
                >
                  <h3 className="text-sm font-semibold text-emerald-50 mb-4">Company</h3>
                  <ul className="space-y-3">
                    {companyLinks.map((ln) => (
                      <li key={ln.label}>
                        <Link href={ln.href} className="text-[#FFFFFF] hover:text-white transition-colors duration-300">
                          {ln.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  className="md:col-span-2"
                >
                  <h3 className="text-sm font-semibold text-emerald-50 mb-4">More Links</h3>
                  <ul className="space-y-3">
                    {moreLinks.map((ln) => (
                      <li key={ln.label}>
                        <Link href={ln.href} className="text-[#FFFFFF] hover:text-white transition-colors duration-300">
                          {ln.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                  className="md:col-span-2"
                >
                  <h3 className="text-sm text-[#FFFFFF] mb-4">Contact Details</h3>
                  <ul className="space-y-4 text-[#FFFFFF]">
                    {contactDetails.map((c) => (
                      <li key={c.type} className="flex items-start gap-2">
                        {c.type === "location" && <Icons.pin />}
                        {c.type === "phone" && <Icons.phone />}
                        {c.type === "email" && <Icons.mail />}

                        <div>
                          {c.href ? (
                            <Link href={c.href} className="hover:underline transition-all duration-300">
                              {c.label}
                            </Link>
                          ) : (
                            <span>{c.label}</span>
                          )}

                          {c.meta && <div className="text-xs text-white">{c.meta}</div>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 }}
                className="mt-6 border-t border-[#172121] pt-5 flex flex-col md:flex-row md:items-center md:justify-between"
              >
                <div className="text-xs text-white">
                  Copyright © {new Date().getFullYear()} Soole | All Rights Reserved
                </div>

                <div className="mt-4 md:mt-0 flex items-center space-x-3">
                  {socialLinks.map((s) => (
                    <Link
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="w-8 h-8 flex items-center justify-center text-xs text-[#FFFFFF] transition-all duration-300"
                    >
                      <span className="sr-only">{s.label}</span>
                      {s.label === "facebook" && <Icons.facebook />}
                      {s.label === "instagram" && <Icons.instagram />}
                      {s.label === "twitter" && <Icons.twitter />}
                      {s.label === "linkedin" && <Icons.linkedin />}
                      {s.label === "youtube" && <Icons.youtube />}
                    </Link>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1.1 }}
                className=" py-3 border-t border-[#172121] text-sm text-[#B3B5B4]"
              >
                Designed and developed by{" "}
                <Link
                  href="https://mobilitiafrica.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-emerald-400 transition-colors duration-300 underline"
                >
                  Mobiliti Africa
                </Link>
              </motion.div>
            </div>
          </div>
        </footer>
      </section>
    </>
  )
}
