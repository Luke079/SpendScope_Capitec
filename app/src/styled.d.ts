import "styled-components";
import type { Theme } from "./shared/styles/theme.ts";

declare module "styled-components" {
  // Theme tokens are the whole DefaultTheme; the empty extension is the styled-components pattern.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends Theme {}
}
