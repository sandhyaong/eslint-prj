// // eslint-rules/require-id-on-input.js
// module.exports = {
//     meta: {
//       type: 'problem',
//       docs: {
//         description: 'Ensure <input> elements have an id attribute',
//         category: 'Best Practices',
//         recommended: true,
//       },
//       schema: [], // No options for this rule
//     },
//     create: function (context) {
//       console.log("Custom rule is running");
//       return {
//         // Look for input tags
//         'Element[nodeName="input"]': function (node) {
//           console.log("17,ANVVVV")
//           context.report({
//             node: node,
//             message: 'Input element must have an id attribute.',
//           });
//           if (!node.attributes.some(function (attr) { return attr.key.name === 'id'})) {
//           }
//         },
//       };
//     },
//   };
module.exports = {
  meta: {
    type: "problem",
    docs: {
      description: "Ensure <input> elements have an id attribute",
      category: "Best Practices",
      recommended: true,
    },
    messages: {
      noId: "Actionable elements (e.g., buttons, links) must have an id attribute.",
    },
    schema: [],
  },
  // create: function (context) {
  //   return {
  //     "Element$1[name!='svg']"(node) {
  //       if (node.name) {
  //         const actionableElements = [
  //           "button",
  //           "a",
  //           "input",
  //           "select",
  //           "textarea",
  //           "mat-button",
  //           "mat-raised-button",
  //           "mat-icon-button",
  //           "mat-flat-button",
  //           "mat-stroked-button",
  //           "mat-menu-item",
  //           "mat-select",
  //           "mat-checkbox",
  //           "mat-radio-button",
  //           "mat-slide-toggle",
  //           "mat-slider",
  //         ];

  //         const isActionable = actionableElements.includes(node.name);

  //         const hasClickEvent = node.outputs.some(
  //           (output) => output.name === "click"
  //         );

  //         const hasId = node.attributes.some((attr) => attr.name === "id");

  //         if ((isActionable || hasClickEvent) && !hasId) {
  //           context.report({
  //             loc: node.loc,
  //             messageId: "noId",
  //           });
  //         }
  //       }
  //     },
  //   };
  // },
  create: function (context) {
    return {
      Element$1: function (node) {
        if (node.name && node.name !== "svg") {
          var actionableElements = [
            "button",
            "a",
            "input",
            "select",
            "textarea",
            "mat-button",
            "mat-raised-button",
            "mat-icon-button",
            "mat-flat-button",
            "mat-stroked-button",
            "mat-menu-item",
            "mat-select",
            "mat-checkbox",
            "mat-radio-button",
            "mat-slide-toggle",
            "mat-slider",
          ];
  
          var isActionable = actionableElements.includes(node.name);
  
          var hasClickEvent = node.outputs && node.outputs.some(function (output) {
            return output.name === "click";
          });
  
          var hasId = node.attributes && node.attributes.some(function (attr) {
            return attr.name === "id";
          });
  
          if ((isActionable || hasClickEvent) && !hasId) {
            context.report({
              loc: node.loc,
              messageId: "noId",
            });
          }
        }
      },
    };
  },
  
  
};
        
    