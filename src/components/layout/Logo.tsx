import Image from "next/image";

export function Logo({ variant = "horizontal", className = "" }: { variant?: "horizontal" | "stacked"; className?: string }) {
  if (variant === "stacked") {
    return (
      <Image
        unoptimized
        src="/brand/logo-full.png"
        alt="Fruites del Baix Llobregat, S.L."
        width={825}
        height={336}
        sizes="240px"
        className={className}
      />
    );
  }
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <svg aria-hidden="true" viewBox="126 98 418 422" fill="#007937" className="size-12 lg:size-14">
        <path d="M396 192C389 113 286 113 232 193C176 274 153 455 245 473C308 486 356 435 376 398Q390 377 386 407C367 478 297 530 219 514C104 493 111 314 169 220C228 121 351 68 416 121C445 144 424 190 407 198Q398 201 396 192Z" />
        <path d="M273 211C280 182 318 199 336 194C326 215 326 296 308 321C289 355 248 342 253 319Q256 310 266 309C267 340 297 342 303 306L319 206C295 203 286 202 277 213Q272 217 273 211Z" />
        <path d="M339 340C339 312 302 321 309 344C314 359 350 371 337 405C326 434 279 436 276 410Q276 398 288 394C291 431 331 423 326 398C323 380 289 368 297 340C305 307 350 307 350 329Q347 345 339 340Z" />
        <path d="M455 342C429 330 430 301 448 268C451 282 485 305 455 342ZM464 354C485 281 514 306 541 295C531 315 544 347 476 363Q466 364 464 354ZM481 370Q505 356 532 372Q501 396 481 370ZM468 374Q515 401 486 463C477 445 444 437 451 391Q453 376 468 374ZM407 401Q417 365 445 369C454 372 439 396 427 398ZM449 354C402 298 373 346 359 344C394 385 421 361 445 359Z" />
      </svg>
      <span className="whitespace-nowrap text-center font-sans text-[15px] font-bold leading-none tracking-[0.01em] text-black sm:text-base">
        FRUITES DEL BAIX
        <br />
        LLOBREGAT
      </span>
    </span>
  );
}
