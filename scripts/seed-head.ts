import { database } from "../src/common/lib/head/db";
import {
  createPost,
  createTranslation,
  listPosts,
  mutatePost,
  featurePost,
} from "../src/common/lib/head/store";
import { saveMedia } from "../src/common/lib/head/media";
import {
  demoContent,
  demoPortugueseContent,
} from "../src/common/lib/head/demo";
import type { Content } from "../src/common/lib/head/types";

async function main() {
  if (
    process.env.NODE_ENV === "production" ||
    process.env.HEAD_DATABASE_URL ||
    process.env.HEAD_DATA_DIR
  )
    throw new Error(
      "Sample content can only be seeded into the default local database.",
    );
  if ((await listPosts()).some((post) => post.draft.demo)) {
    console.log("Local sample stories already exist. No changes made.");
    return;
  }
  const samples: Partial<Content>[] = [
    {},
    {
      title: "From a first idea to a working prototype.",
      category: "Projects",
      summary:
        "Start small. Build something you can question. A look at the process behind turning curiosity into useful tools.",
    },
    {
      title: "Your first steps into machine learning.",
      category: "Classes",
      summary:
        "An approachable place to begin: the questions, tools, and habits that make learning together worthwhile.",
    },
    {
      title: "The best part is who you build it with.",
      category: "Community",
      cover: "/images/work-meet.jpeg",
      coverAlt: "TAIL members working together around a table.",
      summary:
        "Behind every project is a group of people sharing what they know — and figuring out the rest together.",
    },
    {
      title: "A good experiment starts with a better question.",
      category: "Research",
      summary:
        "Notes on making research understandable, documenting the process, and learning from unexpected results.",
    },
    {
      title: "Aprender, experimentar, compartilhar.",
      category: "Classes",
      language: "pt",
      summary:
        "Um espaço para aprender em conjunto, fazer perguntas e transformar ideias em pequenos experimentos.",
    },
    {
      title: "Built in the open. Made to be explored.",
      category: "Projects",
      summary:
        "Why sharing the process matters as much as sharing the result. A place for project notes, demos, and next steps.",
    },
    {
      title: "Toda ideia precisa de uma comunidade.",
      category: "Community",
      language: "pt",
      summary:
        "Pessoas, encontros e descobertas: um novo capítulo para compartilhar o que acontece na TAIL.",
    },
  ];
  for (const [index, sample] of samples.entries()) {
    let content: Content = {
      ...demoContent,
      language: "en",
      authors: index === 0 ? demoContent.authors : ["TAIL"],
      ...sample,
    };
    if (index > 0)
      content.markdown =
        content.language === "pt"
          ? `Este é um **artigo de demonstração**, criado para explorar o HEAD by TAIL. Não representa um anúncio ou resultado de pesquisa.\n\n## Um lugar para começar\n\n${content.summary}\n\n## Ideias em movimento\n\nConheça os [projetos da TAIL](/projects) e as pessoas que fazem parte desta comunidade.\n\n## O próximo capítulo\n\nEste espaço receberá histórias, aulas e descobertas publicadas pela equipe.`
          : `This is a **sample story** for exploring HEAD by TAIL, not a project announcement or research result.\n\n## A place to begin\n\n${content.summary}\n\n## Learn by making\n\nA useful story makes the process visible. Describe the question, show what you tried, and explain what you learned.\n\n## Keep exploring\n\nVisit the [TAIL project catalog](/projects) or [meet the league](/about).`;
    let post = await createPost("local-demo", content);
    if (index === 0) {
      const rate = 16000,
        count = rate * 3;
      const wav = Buffer.alloc(44 + count * 2);
      wav.write("RIFF");
      wav.writeUInt32LE(36 + count * 2, 4);
      wav.write("WAVEfmt ", 8);
      wav.writeUInt32LE(16, 16);
      wav.writeUInt16LE(1, 20);
      wav.writeUInt16LE(1, 22);
      wav.writeUInt32LE(rate, 24);
      wav.writeUInt32LE(rate * 2, 28);
      wav.writeUInt16LE(2, 32);
      wav.writeUInt16LE(16, 34);
      wav.write("data", 36);
      wav.writeUInt32LE(count * 2, 40);
      for (let i = 0; i < count; i++)
        wav.writeInt16LE(
          Math.round(
            Math.sin((2 * Math.PI * 440 * i) / rate) *
              2000 *
              Math.min(1, i / 800, (count - i) / 800),
          ),
          44 + i * 2,
        );
      const audio = await saveMedia(post.id, wav, "sample-tone.wav");
      content = {
        ...content,
        markdown: content.markdown.replace(
          "## Make the comparison clear",
          `[A quiet 440 Hz tone · 3 seconds](${audio.url} "audio")\n\n*Audio description: a steady, synthetic tone with a soft fade in and out. Generated for this demonstration.*\n\n## Make the comparison clear`,
        ),
      };
    }
    post = await mutatePost(
      post.id,
      {
        action: "save",
        version: post.version,
        content,
        slug: `sample-${content.title
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/-$/, "")}`,
      },
      "local-demo",
    );
    post = await mutatePost(
      post.id,
      { action: "preview", version: post.version },
      "local-demo",
    );
    await mutatePost(
      post.id,
      { action: "publish", version: post.version },
      "local-demo",
    );
    const date = new Date(Date.UTC(2026, 8, 8 - index)).toISOString();
    await (
      await database()
    ).execute({
      sql: "UPDATE head_posts SET published_at = ? WHERE id = ?",
      args: [date, post.id],
    });
    if (index === 0) {
      await featurePost(post.id, true);
      const audioUrl = content.markdown.match(
        /\]\((\/api\/head\/media\/[^ ]+) "audio"\)/,
      )?.[1];
      const portuguese = {
        ...demoPortugueseContent,
        markdown: audioUrl
          ? demoPortugueseContent.markdown.replace(
              "## Torne a comparação clara",
              `[Tom suave de 440 Hz · 3 segundos](${audioUrl} "audio")\n\n*Descrição do áudio: um tom sintético contínuo, com entrada e saída suaves. Gerado para esta demonstração.*\n\n## Torne a comparação clara`,
            )
          : demoPortugueseContent.markdown,
      };
      let translation = await createTranslation(post.id, "pt", "local-demo");
      translation = await mutatePost(
        translation.id,
        {
          action: "save",
          version: translation.version,
          content: portuguese,
          slug: "sample-pequenos-sinais-grandes-perguntas",
        },
        "local-demo",
      );
      translation = await mutatePost(
        translation.id,
        { action: "preview", version: translation.version },
        "local-demo",
      );
      await mutatePost(
        translation.id,
        { action: "publish", version: translation.version },
        "local-demo",
      );
    }
  }
  console.log(
    "Created 8 clearly labeled local sample stories, including playable audio and linked English/Portuguese versions.",
  );
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
