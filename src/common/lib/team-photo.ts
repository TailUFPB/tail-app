// The roster is synced from tail-data. Only override its known missing files
// so a new picture URL from a later sync takes effect automatically.
export const TEAM_IMAGE_ROOT =
  "https://raw.githubusercontent.com/TailUFPB/tail-data/refs/heads/main/images/";

const replacements = new Map([
  ["CaioChacon.jpg", "/images/rotation/CaioChacon.png"],
  // tail-data@0ddaa5e includes IgorSimoes.jpeg and JoaquimCavalcante.jpeg.
  ["IgorSimoes.jpg", "/images/team/igor-simoes.jpeg"],
  ["IgorSimoes.jpeg", "/images/team/igor-simoes.jpeg"],
  ["JoaquimBreno.jpg", "/images/team/joaquim-breno.jpeg"],
  // Public profile photo from github.com/candidoalfilho.
  ["CandidoFilho.jpg", "/images/team/candido-filho.jpg"],
  ["CandidoFilho.jpeg", "/images/team/candido-filho.jpg"],
]);

export function resolveTeamPhoto(url: string): string {
  if (!url?.startsWith(TEAM_IMAGE_ROOT)) return url;
  return replacements.get(url.slice(TEAM_IMAGE_ROOT.length)) ?? url;
}
