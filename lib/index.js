/**
 * dsh-bundle-essentials
 *
 * 本包本身不注册任何服务，只通过 cordis.patch.yml 把一组配套插件
 * 一次性挂进 profile。装完即生效，无需手动逐个添加。
 */
export const name = "dsh-bundle-essentials";

export const apply = () => {
  // 空实现：所有实际插件由 patch 文件注入
};
