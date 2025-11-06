import Link from "next/link";
import Image from "next/image";

const contacts = [
  {
    icon: "/1.png",
    title: "Call",
    desc: "Reach us directly for any queries or support.",
    value: "+91 9193108557",
    href: "tel:+919193108557",
  },
  {
    icon: "/2.png",
    title: "Mail",
    desc: "Send us your feedback or questions via email.",
    value: "bishtkaran50000@gmail.com",
    href: "mailto:bishtkaran50000@gmail.com",
  }
];

const Contact = () => {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image src="/bgc.jpg" alt="background" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e1e26]/75 to-[#2d1b4e]/80" />
      </div>
      {/* Header */}
      <div className="mt-16 mb-8">
        <h1 className="text-[#7DD3FC] text-5xl md:text-6xl font-bold text-center drop-shadow-lg">
          Contact ous...
        </h1>
        <p className="text-[#9ca3af] text-center mt-2 max-w-xl mx-auto">
          We're here to help! Reach out to us through any of the methods below.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-8 mb-16">
        {contacts.map((c, idx) => (
          <div
            key={idx}
            className="w-[240px] h-[260px] bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl flex flex-col items-center p-6 transition-transform hover:scale-105 border border-[#7DD3FC]"
          >
            <div className="mb-3">
              <Image src={c.icon} alt={c.title} width={48} height={48} />
            </div>
            <p className="font-bold text-lg text-[#7DD3FC] mb-1">{c.title}</p>
            <p className="text-[14px] text-[#9ca3af] text-center mb-4">
              {c.desc}
            </p>
            <Link href={c.href} target="_blank">
              <button className="px-4 py-2  text-white font-bold shadow">
                <div className="hover:scale-90 text-[14px]">{c.value}</div>
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contact;