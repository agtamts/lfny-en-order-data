# LFNY en order · 核准数据

本仓库托管 [LFNY en order](https://github.com/agtamts/lfny-en-order) 扩展使用的**人工核准播出顺序**，通过 GitHub Pages 分发：

```
https://agtamts.github.io/lfny-en-order-data/approved.json
```

- `approved.json` 由 `export.mjs` 从核对后台（lfny.agtamts.uk）导出已核准的期生成
- GitHub Actions 每小时自动导出并提交一次（`auto-export-approved`）
- 插件运行时读取此 JSON 作为核准顺序；读不到时退回打包快照 / 维基
