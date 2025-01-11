import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/base/button";
import Section from "@/components/comp/Section";

import AbstractFig from "@/components/figures/AbstractFig";

export default function Home() {
  return (
    // pt-4 lg:border-x lg:border-b lg:p-4
    <main className="w-full">
      <Section
        secStyle="bg-fg"
        contStyle="flex p-12 justify-between rounded mb-4 gap-8 flex-wrap lg:flex-nowrap lg:py-16 lg:px-8"
      >
        <div className="lg:py-12">
          <h1
            className="mb-2
            text-3xl font-bold
            lg:text-5xl lg:leading-[3.5rem]
            "
          >
            A study and research <br />
            community in <br />
            João Pessoa
            <span className="text-primary">.</span>
          </h1>
          <p className="mb-4 text-neutral-500">
            We aim to promote an environment for the exchange of
            knowledge.
          </p>
        </div>
        <div>
          <AbstractFig />
        </div>
      </Section>
      <Section
        secStyle="bg-"
        contStyle="flex p-12 gap-8 rounded mb-4
        flex-wrap lg:px-8 justify-between
        lg:flex-nowrap lg:items-center lg:gap-24"
      >
        <div>
          <h2 className="text-xl">Lorem ipsum dolor sit amet.</h2>
          <p className="text-neutral-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
        <div>
          <Link href={"/"}>
            <Button
              variant="outline"
              className="px-12"
            >
              Vamos
            </Button>
          </Link>
        </div>
      </Section>
      <Section
        secStyle="bg-fg"
        contStyle="flex p-12 gap-8 rounded mb-4
        flex-wrap lg:px-8 justify-between
        lg:flex-nowrap lg:items-center lg:gap-24"
      >
        <div>
          <h2 className="text-xl">Lorem ipsum dolor sit amet.</h2>
          <p className="text-neutral-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
        <div>
          <Link href={"/"}>
            <Button
              variant="outline"
              className="px-12"
            >
              Vamos
            </Button>
          </Link>
        </div>
      </Section>
      <Section
        contStyle="flex p-16 gap-8 rounded
        flex-wrap lg:px-8 justify-between mb-4
        lg:flex-nowrap lg:items-center lg:gap-24
        "
      >
        <div className="border-b border-r p-4 rounded lg:mb-4">
          <h2 className="text-2xl w-36">Lorem</h2>
        </div>
        <p className="text-neutral-500">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ab
          architecto consequuntur consectetur, perferendis ea
          mollitia!
        </p>
      </Section>
    </main>
  );
}
