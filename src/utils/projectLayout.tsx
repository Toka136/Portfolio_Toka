/**
 * Works out the desktop grid placement for any number of projects:
 * cards go two per row (wide/narrow, then narrow/wide, …) and a lone
 * last card is centred on its own row. Mobile is always one column.
 *
 * Full class names are written out so Tailwind can detect them.
 */
export function getProjectLayout(index: number, total: number) {
  const isLoneLast = index === total - 1 && total % 2 === 1;

  if (isLoneLast) {
    return {
      span: "lg:col-span-8 lg:col-start-3",
      preview: "h-60 lg:h-[340px]",
    };
  }

  const row = Math.floor(index / 2);
  const isWide = (index % 2 === 0) === (row % 2 === 0);

  return {
    span: isWide ? "lg:col-span-7" : "lg:col-span-5",
    preview: "h-60 lg:h-[290px]",
  };
}