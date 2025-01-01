import Link from "next/link";

// import style from "src/styles/404.module.css";

export default function Custom404() {
  return (
    <div className={`h-screen`}>
      <div className="h-full w-full flex flex-col items-center justify-center ">
        <h1 className="font-archivoBlack text-[150px] md:text-[200px] leading-[217px]">
          404
        </h1>
        <div className="pt-7 font-semibold text-3xl flex flex-col gap-1.5 text-center">
          <p>oops!</p>
          <p>Something is missing...</p>
        </div>
        <p className="pt-2.5 text-lg md:text-xl max-w-full text-center">
          We can’t find the page you’ve been looking for.
        </p>
        <Link
          href={"/"}
          className={`px-7 py-3 mt-9 rounded-5 font-medium bg-primary`}
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
