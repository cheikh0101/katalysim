"use client";

interface PropertyMapProps {
    location: string;
}

export default function PropertyMap({ location }: PropertyMapProps) {
    const encodedLocation = encodeURIComponent(location);
    const src = `https://maps.google.com/maps?q=${encodedLocation}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

    return (
        <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-sm border border-slate-100">
            <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                marginHeight={0}
                marginWidth={0}
                src={src}
                title={`Localisation de ${location}`}
            ></iframe>
        </div>
    );
}
