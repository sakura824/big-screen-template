# 如何推送到GitHub

已完成本地Git仓库初始化和首次提交。按照以下步骤推送到GitHub：

## 步骤1：在GitHub创建新仓库

1. 访问 https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `big-screen-template` (或你喜欢的名字)
   - **Description**: 通用大屏数据可视化模板 - Vue2 + Leaflet + ECharts
   - **Public/Private**: 选择公开或私有
   - ⚠️ **不要**勾选 "Initialize this repository with a README"
   - ⚠️ **不要**添加 .gitignore 或 license（我们已经有了）
3. 点击 "Create repository"

## 步骤2：推送到GitHub

创建完仓库后，GitHub会显示命令。在本项目目录执行：

```bash
# 添加远程仓库（替换 YOUR_USERNAME 为你的GitHub用户名）
git remote add origin https://github.com/YOUR_USERNAME/big-screen-template.git

# 推送到GitHub
git branch -M main
git push -u origin main
```

**示例：**
如果你的GitHub用户名是 `zhangsan`，仓库名是 `big-screen-template`，则执行：

```bash
git remote add origin https://github.com/zhangsan/big-screen-template.git
git branch -M main
git push -u origin main
```

## 步骤3：验证

推送成功后，访问你的GitHub仓库页面，应该能看到所有文件。

## 完成 ✅

你的项目已成功推送到GitHub！

---

## 后续更新代码

以后修改代码后，使用以下命令推送更新：

```bash
git add .
git commit -m "你的提交信息"
git push
```

---

## 提示

如果推送时需要输入用户名和密码：
- **用户名**: 你的GitHub用户名
- **密码**: 使用 Personal Access Token（不是GitHub登录密码）

如何创建 Personal Access Token：
1. GitHub 右上角头像 → Settings
2. Developer settings → Personal access tokens → Tokens (classic)
3. Generate new token → 勾选 repo 权限
4. 复制生成的token，在密码处粘贴
