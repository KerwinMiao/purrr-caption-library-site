# Purrr 文案素材库部署说明

这个项目是纯静态网页：只有 `index.html`、`style.css`、`script.js` 和 `assets/` 图片资源。

它不需要后端、不需要数据库、不需要 API Key。发布到 GitHub Pages、Netlify、Cloudflare Pages 这类静态网页服务后，手机、工作 Mac、平板都可以通过同一个网址打开。

## 重要说明：数据怎么保存

网页里的文案、hashtags、emoji、颜文字和 BGM 信息会保存到当前浏览器的 `localStorage`。

BGM 音频文件比较大，不适合直接放进 `localStorage`，所以会保存到当前浏览器的 `IndexedDB` 本地文件库。

这意味着：

- 同一台设备、同一个浏览器刷新后不会丢。
- 手机和 Mac 的数据不会自动同步。
- 换设备时，用网页里的「导出数据」导出 JSON，再在另一台设备点「导入数据」恢复。
- 新版导出的 JSON 会包含 BGM 音频数据；如果 BGM 文件很多，备份文件会比较大。
- 旧版导出的 JSON 仍然可以导入，新版会自动补齐 BGM 分类和空 BGM 库。
- 如果要多设备实时同步，就需要额外接后端或云数据库，这个版本没有做，也不会展示假的云同步链接。

## BGM 使用说明

- 可以把 mp3、wav、m4a 等音频文件拖进网页的 BGM 区域。
- 可以按悲惨类、治愈类、搞笑类、反差类、投喂类、生病/救助类、常用分类管理。
- 卡片里可以播放、下载、编辑、删除、标记常用。
- 网页会尽量支持从 BGM 卡片拖出音频，但剪映 / CapCut 是否接收网页拖拽由浏览器和剪映决定。
- 最稳定的方式是点击「下载音频」，然后从下载文件夹拖进剪映。

## 方案一：只在同一个 Wi-Fi 下临时打开

适合：你在家里或办公室，想让手机临时访问你 Mac 上跑着的网页。

1. 在项目文件夹里运行本地服务：

```bash
python3 -m http.server 4174 --bind 0.0.0.0
```

2. 查看这台 Mac 的局域网 IP：

```bash
ipconfig getifaddr en0
```

3. 假设输出是 `192.168.1.23`，其他设备打开：

```text
http://192.168.1.23:4174/index.html
```

注意：

- 其他设备必须和这台 Mac 在同一个 Wi-Fi。
- Mac 不能关机、睡眠或断网。
- 如果打不开，通常是公司网络、防火墙或 Wi-Fi 隔离限制了局域网访问。

## 方案二：发布到 GitHub Pages，获得一个长期网址

适合：你想在任何设备、任何网络下都能打开。

1. 登录 GitHub。
2. 新建一个仓库，例如：

```text
purrr-caption-library
```

3. 把这些文件上传到仓库根目录：

```text
index.html
style.css
script.js
.nojekyll
assets/purrr-logo.png
assets/purrr-logo-source.png
```

4. 打开仓库的 `Settings`。
5. 找到 `Pages`。
6. Source 选择 `Deploy from a branch`。
7. Branch 选择 `main`，目录选择 `/root`。
8. 保存后等待一会儿，GitHub 会给你一个网址，类似：

```text
https://你的用户名.github.io/purrr-caption-library/
```

以后你用任何设备打开这个网址都可以使用。

## 方案三：拖拽发布到 Netlify

适合：你不想研究 GitHub 设置，只想尽快得到一个网址。

1. 打开 Netlify 的 Deploy 页面。
2. 把整个项目文件夹拖进去。
3. Netlify 会生成一个网址。
4. 任何设备打开这个网址都可以使用。

## 日常跨设备使用建议

1. 主设备上编辑好文案和 emoji。
2. 点击「导出数据」保存 JSON 备份。
3. 在另一台设备打开同一个网页。
4. 点击「导入数据」，选择 JSON 文件。
5. 这台设备之后也会在自己的浏览器里保存数据。
