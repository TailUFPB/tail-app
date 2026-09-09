import Section from "@/components/comp/Section";

const notFound = () => {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="w-full focus:outline-none"
    >
      <Section
        secStyle="bg-fg"
        contStyle="flex p-12 gap-8 rounded mb-4
        flex-wrap lg:p-24 justify-between
        lg:flex-nowrap lg:items-center lg:gap-24"
      >
        <h1 className="text-3xl font-bold">Página não encontrada</h1>
      </Section>
      <Section
        secStyle="bg-bg"
        contStyle="flex p-12 gap-8 rounded mb-4
      flex-wrap lg:p-12 justify-between
      lg:flex-nowrap lg:items-center lg:gap-24"
      ></Section>
    </main>
  );
};

export default notFound;
