import Image from "next/image";

export function Phone({ screen, alt, hero = false }: { screen: string; alt: string; hero?: boolean }) {
  return (
    <div className="device">
      <div className="screen">
        <Image src={`/centrail/${screen}.png`} alt={alt} width={1179} height={2556}
          sizes="(max-width: 650px) 240px, 330px" preload={hero} />
      </div>
    </div>
  );
}
