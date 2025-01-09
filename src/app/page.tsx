import { Line } from "@/components/base/line";

export default function Home() {
  return (
    <main className="pt-4 lg:border-x lg:border-b lg:p-4">
      <section 
        className="flex p-12 justify-between border rounded mb-4 gap-8 flex-wrap lg:flex-nowrap lg:p-16"
      >
        <div>
          <h1 className="mb-2
          text-3xl 
          lg:text-5xl lg:leading-[3.5rem]
          ">
          TAIL - UFPB          
        </h1>

        </div>
      </section>

      <section 
        className="flex p-16 border gap-8 rounded
        flex-wrap lg:p-16 justify-between
        lg:flex-nowrap lg:items-center lg:gap-24
        "
      >
        <div>
          <h2 className="text-xl">
            Lorem ipsum dolor sit amet.
          </h2>
          <p className="text-neutral-500">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eos, officia?
          </p>
          </div>
      </section>
      <Line />
    </main>
  );
};