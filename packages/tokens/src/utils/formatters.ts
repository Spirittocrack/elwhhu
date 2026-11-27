// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {
  fillPenpotStructure,
  removePenpotDanglingAndFormatAliases,
  formatTokensForPenpot,
} from "./penpotFormatter.ts";

const formatters = {
  penpot: {
    fillPenpotStructure,
    removePenpotDanglingAndFormatAliases,
    formatTokensForPenpot,
    singleFile: true,
  },
};

export default formatters;
