# APpery 小城 · Blender 源工程

这里公开的是三代**可编辑的 Blender 工程**，不是网页压缩后的 GLB。工程保留独立对象、集合、材质、灯光、相机和动画，可用 Blender 5.2 或更新版本打开。下载后，在 3D 视图中按数字键盘 `0` 查看当前相机，按空格预览交通动画。

| 文件 | 内容 |
| --- | --- |
| [`city-v3.blend`](source/city-v3.blend) | 第三代城市场景，含重做的车辆、滨河景观和邮局细节。建议从这版开始编辑。 |
| [`city-v2.blend`](source/city-v2.blend) | 第二代城市场景，含城市时钟和昼夜光照。 |
| [`city-v1.blend`](source/city-v1.blend) | 第一代城市场景，含滨河街区和循环交通。 |
| [`layout_validation.json`](source/layout_validation.json) | v1 的历史布局检查记录，不代表 v2 或 v3 的检查结果。 |

公开副本与本地原件分开保存：清除了本机资源路径，替换了在网页渲染中不使用的旧文字对象上的 Windows 字体。已建模的招牌几何保留不变。v3 使用的开源字体子集和许可已打包进文件；不需要另外安装素材或插件。部分对象和集合在 Blender 里本来就是隐藏的，打开工程后仍将保持隐藏。

如需为网站重新导出，将对应版本的公开副本复制到 `blender/city-v2.blend` 或 `blender/city-v3.blend`，以当前分支的 `scripts/export-city.py` 所指定的版本为准。再按[仓库说明](../README.md)运行导出。公开副本的文件校验值与原件不同，重新导出会生成新的模型清单。

## 许可 / License

APpery 在上述三份 `.blend` 工程中有权授权的原创模型、材质和动画，以及随附的布局检查记录，按 [Creative Commons 署名 4.0 国际（CC BY 4.0）](https://creativecommons.org/licenses/by/4.0/) 公开。你可以修改、再发布或商用；对外分享时请注明 **APpery**、附上[原始仓库链接](https://github.com/APpery1/APpery1.github.io/tree/main/blender)和许可链接，并说明是否做过修改。许可条款含免责声明。

嵌入字体另按 [SIL Open Font License 1.1](../public/assets/fonts/OFL.txt) 授权；Blender 自带字体仍遵循原许可。此处的 CC BY 许可不覆盖网站代码、照片、文档、游戏、第三方素材或商标。

Original city assets by APpery that APpery is entitled to license, and the accompanying layout report, are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The embedded font retains its [SIL OFL 1.1](../public/assets/fonts/OFL.txt) license. This notice does not license the site code, photos, documents, game, third-party assets, or trademarks.
