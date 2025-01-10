import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/base/button';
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

          <Link href={"/"}>
            <Button 
              className="mt-8 w-48 h-8"
              variant="outline"
              >
              Vamos
            </Button>
          </Link>
        </div>
        <div>
        </div>
      </section>

      <section 
        className="flex p-12 border gap-8 rounded mb-4
        flex-wrap lg:p-12 justify-between
        lg:flex-nowrap lg:items-center lg:gap-24
        "
      >
        <div>
          <h2 className="text-xl">
            Lorem ipsum dolor sit amet.
          </h2>
          <p className="text-neutral-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

        </div>
        <div>
          <Link href={"/"}>
            <Button variant="outline" className="px-12">
              Vamos
            </Button>
          </Link>
        </div>
      </section>

      <section className="flex p-12 border gap-8 rounded
        flex-wrap lg:p-12 justify-between mb-4
        lg:flex-nowrap lg:items-center lg:gap-24
        ">
        <div className="border-b border-r p-4 rounded lg:mb-4">
          <h2 className="text-2xl w-36">
            Lorem
          </h2>
        </div>
        <p className="text-neutral-500">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab architecto consequuntur consectetur, perferendis ea mollitia!        
        </p>
      </section>
    </main>
  );
};