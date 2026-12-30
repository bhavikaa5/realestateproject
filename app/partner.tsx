"use client";
import { useRef } from "react";
import { quote } from "./content";
export default function Partner() {
  const ref = useRef<HTMLDialogElement>(null);
  const url = process.env.NEXT_PUBLIC_TESTIMONIAL_VIDEO;
  return (
    <>
      <div className="partner">
        {url ? (
          <video
            controls
            preload="none"
            poster="/partner.webp"
            src={url}
            aria-label="Tabish Khan testimonial"
          />
        ) : (
          <button
            type="button"
            aria-label="Read Tabish Khan's testimonial"
            onClick={() => ref.current?.showModal()}
            className="relative cursor-pointer"
          >
            <img
              alt="Tabish Khan"
              loading="lazy"
              src="/partner.webp"
              width="600"
              height="464"
            />
            <span
              className="absolute top-1/2 left-1/2 grid size-[20%] -translate-1/2 place-items-center rounded-full bg-white text-4xl text-blue-600 shadow-lg"
              style={{ height: "auto", aspectRatio: 1 }}
            >
              ❞
            </span>
          </button>
        )}
        <div>
          <div className="flex items-center gap-4">
            <img
              alt=""
              width="80"
              height="80"
              loading="lazy"
              src="/avatar.webp"
            />
            <b className="text-lg">Tabish khan</b>
            <span className="ml-auto text-7xl text-[#0078ff]">❞</span>
          </div>
          <blockquote className="mt-5">{quote}</blockquote>
        </div>
      </div>
      <dialog
        aria-label="Testimonial"
        ref={ref}
        className="m-auto max-w-lg rounded-xl p-8 backdrop:bg-black/60"
      >
        <blockquote>{quote}</blockquote>
        <p className="mt-4 font-bold">Tabish khan</p>
        <form method="dialog">
          <button className="cta mt-6">Close</button>
        </form>
      </dialog>
    </>
  );
}
