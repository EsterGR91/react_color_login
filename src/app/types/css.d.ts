// src/types/css.d.ts
declare module "*.css" {
  const content: { readonly [className: string]: string };
  export default content;
}
