import { SitePage } from "@sankhyatronics/apiclient";
import { ISitePageTreeNode } from "./Interfaces";

// ---- tree builder ----
export function buildTree(sitePages: SitePage[]): ISitePageTreeNode[] {
  if (!sitePages) return [];
  const pageMap = new Map<number, ISitePageTreeNode>();
  const tree: ISitePageTreeNode[] = [];

  // First pass: create all nodes with empty children arrays
  sitePages.forEach(page => {
    pageMap.set(page.id, {
      ...page,
      children: []
    });
  });
  // Second pass: build the tree structure
  sitePages.forEach(page => {
    const currentPage = pageMap.get(page.id)!;

    const parent = page.parentId == null || page.parentId === 0
      ? undefined
      : pageMap.get(page.parentId);
    if (parent) {
      parent.children.push(currentPage);
    } else {
      // Top-level pages and pages with a missing parent are roots.
      tree.push(currentPage);
    }
  });
  const sortRec = (nodes: ISitePageTreeNode[]) => {
    nodes.sort((a, b) => {
      const titleA = a.page?.title ?? "";
      const titleB = b.page?.title ?? "";
      return titleA.localeCompare(titleB);
    });
    for (const n of nodes) sortRec(n.children ?? []);
  };

  sortRec(tree);
  return tree;
}
