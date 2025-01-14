import Section from "@/components/comp/Section";

const notFound = () => {
  return (
    <>
      <Section
        secStyle="bg-fg"
        contStyle="flex p-12 gap-8 rounded mb-4
        flex-wrap lg:p-24 justify-between
        lg:flex-nowrap lg:items-center lg:gap-24"
      >
        Página Não Encontrada!
      </Section>
      <Section
        secStyle="bg-bg"
        contStyle="flex p-12 gap-8 rounded mb-4
      flex-wrap lg:p-12 justify-between
      lg:flex-nowrap lg:items-center lg:gap-24"
      ></Section>
    </>
  );
};

export default notFound;
