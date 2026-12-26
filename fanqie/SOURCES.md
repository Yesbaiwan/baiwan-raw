# 番茄小说 / 红果短剧去广告：来源记录

## 目录文件

- `fanqie_ads.list`：域名级规则，Shadowrocket 与 Clash/mihomo 共用
- `fanqie_rewrite.module`：Shadowrocket 路径级规则，只处理共享 CDN 上的广告路径

## 帖子

- 原帖：https://linux.do/t/topic/3271357
- 直接给出拦截域名的回帖：https://linux.do/t/topic/3271357/34，内容如下：

```
DOMAIN,ads3-normal-lq.zijieapi.com
DOMAIN,ads5-normal-lq.zijieapi.com
DOMAIN,ads5-normal-lf.zijieapi.com
DOMAIN,ads3-normal-lf.zijieapi.com
DOMAIN,ads5-normal-sinfonlinea.zijieapi.com
DOMAIN,ecomuser.snssdk.com
DOMAIN,webcast5-open-lf.douyin.com
DOMAIN,isaas5-normal-lf.ecombdapi.com
DOMAIN,ecom5-normal-lf.ecombdapi.com

拦截即可

或者用这个RULE-SET：https://raw.githubusercontent.com/xuxuliooo/Rules/master/list/BanAD.list

直接REJECT
```

## 可参考的 GitHub 项目

- https://github.com/abclq/home-dns-adblock
- https://github.com/xuxuliooo/Rules/blob/master/list/BanAD.list
- https://github.com/nethao/openwrt-shortdrama-adblock
- https://github.com/217heidai/adblockfilters
- https://github.com/deezertidal/shadowrocket-rules
- https://github.com/honue/rules
- https://github.com/changzhaoCZ/fqnovel-adrules
- https://github.com/numiame/RULE-SET
- https://github.com/thNylHx/Tools
- https://github.com/clarithromycine/ad-auto
- https://github.com/zqzess/rule_for_quantumultX

## 规则取舍

放行（可能有危险）：

```
*-reading-video.qznovelvod.com
p*-novel-sign.byteimg.com / p*-novel1-sign.byteimg.com
api*-normal*.fqnovel.com
api*-sinfnormal.fqnovel.com
api5-normal-sinfonlinec.fqnovel.com/reading/bookapi/
reading.snssdk.com
lf-fe.fqnovelstatic.com
lf-normal-gr-sourcecdn.bytegecko.com
gecko3.zijieapi.com / gecko5.zijieapi.com
vcs.zijieapi.com
imapi*.zijieapi.com
```

本次优化：

- 原有规则全部保留，未删除。
- 新增广告视频 `-reading-ad.qznovelvod.com`。
- 新增 `applog`、`misc` 的 `-hl/-lf/-lq` 变体。
- 新增 `webcast5-open-`、`ecomuser.snssdk.com`、`mgsdk` 等漏拦域名。
- 新增随机子域广告 CDN 后缀与第三方买量落地页。
- 复查活跃来源后补入 `ad.toutiao.com`、`pangle.cn/com`、`byteurl.cn`、`toutiaocloud.com/net`、`ctobsnssdk.com`、`lf3-ad.searchpstatp.com`。
