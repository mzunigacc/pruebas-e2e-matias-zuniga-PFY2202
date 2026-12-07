const { pathToFileURL } = require("node:url");

module.exports = {
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }],
  ],

  plugins: [
    function adaptImportMetaForJest({ types: t }) {
      return {
        visitor: {
          MemberExpression(path, state) {
            const object = path.node.object;

            if (
              !t.isMetaProperty(object) ||
              object.meta.name !== "import" ||
              object.property.name !== "meta" ||
              !t.isIdentifier(path.node.property)
            ) {
              return;
            }

            const property = path.node.property.name;

            if (property === "env") {
              path.replaceWith(
                t.memberExpression(
                  t.identifier("globalThis"),
                  t.identifier("__viteImportMetaEnv"),
                ),
              );
            }

            if (property === "url") {
              const filename = state.file.opts.filename;

              path.replaceWith(
                t.stringLiteral(
                  pathToFileURL(filename).href,
                ),
              );
            }
          },
        },
      };
    },
  ],
};
