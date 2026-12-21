// Enforces "one function per module" (TypeScript standards, Rule 2): a module may declare
// at most one top-level function, exported or not. Callbacks and nested functions are fine.
const isFunctionNode = (node) =>
  node?.type === 'ArrowFunctionExpression' || node?.type === 'FunctionExpression';

const declaredFunctions = (statement) => {
  const declaration =
    statement.type === 'ExportNamedDeclaration' || statement.type === 'ExportDefaultDeclaration'
      ? statement.declaration
      : statement;
  if (!declaration) return [];
  if (declaration.type === 'FunctionDeclaration') return [declaration];
  if (declaration.type === 'VariableDeclaration') {
    return declaration.declarations.filter((d) => isFunctionNode(d.init));
  }
  return [];
};

export default {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      tooMany: 'A module may contain only one function. Move this one to its own file.',
    },
  },
  create: (context) => ({
    Program: (program) => {
      const found = program.body.flatMap(declaredFunctions);
      found.slice(1).forEach((node) => context.report({ node, messageId: 'tooMany' }));
    },
  }),
};
