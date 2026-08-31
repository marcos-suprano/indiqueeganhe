import Image from "next/image";
import ReferralCTA from "@/components/ReferralCTA";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-24 text-center">
      <Image
        src="/selo-north-burger.png"
        alt="North Burger"
        width={428}
        height={428}
        className="mb-6 h-28 w-28"
        priority
      />
      <span className="mb-4 rounded-full border border-brand/40 bg-brand/10 px-4 py-1 text-sm font-medium text-brand">
        Programa de indicação
      </span>
      <h1 className="max-w-2xl text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
        Indique amigos e ganhe desconto
      </h1>
      <p className="mt-4 max-w-xl text-lg text-zinc-400">
        Indique 2 amigos, garanta seu presente na hora e ajude seus amigos a desbloquear o deles.
      </p>
      <div className="mt-10">
        <ReferralCTA />
      </div>
    </div>
  );
}
