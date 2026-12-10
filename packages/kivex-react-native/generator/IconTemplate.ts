export function generateIconCode(
  svgChildren: string,
  componentName: string,
  usedTags: string[]
): string {
  const uniqueTags = [...new Set(usedTags.filter(Boolean))];

  // Alias SVG primitives that collide with the exported icon component name
  // (e.g., `Circle` importing `Circle` from `react-native-svg`).
  const tagMap = new Map<string, string>();
  for (const tag of uniqueTags) {
    const alias = tag === componentName ? `RNSvg${tag}` : tag;
    tagMap.set(tag, alias);
  }

  const svgImports = [...tagMap.entries()]
    .map(([tag, alias]) => (tag === alias ? tag : `${tag} as ${alias}`))
    .join(', ');

  // Replace matching SVG element tags inside children with their safe aliases
  let updatedChildren = svgChildren;
  for (const [tag, alias] of tagMap.entries()) {
    if (tag !== alias) {
      const tagRegex = new RegExp(`(<\\/?)${tag}(?=(\\s|\\/|>))`, 'g');
      updatedChildren = updatedChildren.replace(tagRegex, `$1${alias}`);
    }
  }

  return `import { forwardRef } from 'react';
import Svg, { ${svgImports} } from 'react-native-svg';
import { IconBase } from '../components/IconBase';
import type { IconProps } from '../types/IconProps';

export const ${componentName} = forwardRef<Svg, IconProps>(
  (
    { 
  
        size = 24, 
        color = 'currentColor', 
        strokeWidth = 2,
        ...props
        },
        ref
  ) => {
    return (
      <IconBase
        ref={ref}
        size={size}
        color={color}
        strokeWidth={strokeWidth}
        {...props}
      >
        ${updatedChildren}
      </IconBase>
    );
  }
);

${componentName}.displayName = '${componentName}';`;
}