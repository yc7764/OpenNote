import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    // eslint-plugin-react-hooks 7의 React Compiler 계열 규칙.
    // eslint-config-next 16으로 올리면서 처음 적용됐고, 기존 코드가 47곳 걸린다.
    // 고치려면 effect·ref 로직을 바꿔야 해서 업그레이드와 분리한다. 그때까지는
    // 경고로 두어 CI를 막지 않되 목록은 계속 보이게 한다. 정리되면 이 블록을 지울 것.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/static-components": "warn",
      "react-hooks/preserve-manual-memoization": "warn",
    },
  },
  {
    ignores: ["node_modules/**", ".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
