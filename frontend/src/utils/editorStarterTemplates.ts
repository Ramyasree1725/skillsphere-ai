export const EDITOR_STARTER_TEMPLATES: Record<string, string> = {
  javascript: "function solve(input) {\n  return input;\n}\n",
  python: "def solve(data):\n    return data\n",
  java: "public class Solution {\n  public static void main(String[] args) {\n    System.out.println(\"Ready\");\n  }\n}\n",
  c: "#include <stdio.h>\nint main() {\n  printf(\"Ready\\n\");\n  return 0;\n}\n",
};
