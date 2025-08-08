## web-homework-frontend

### 介绍
是web大作业（培训管理系统）的前端，负责运行用户查看的图形化界面；
这个项目做的挺完整的，前端-后端-数据库都做好了，前端界面中除了首页还有图片上传功能都做完了；
有登录功能，本来打算用JWT来着，结果作业时间不够了，于是登录没加密（账号：zhaomin，密码：123456）

### 运行
* 先建好数据库，库地址 `jdbc:mysql://localhost:3306/web_project`
* 设置数据库用户 `appuser`，密码 `Zxcvbnm@1015`，把上面那个库的权限给这个用户即可
* 如果**不想做以上两步**，请在修改后端 `/src/main/resources/application.properties` 这个里面的数据库配置
* 前端在终端运行命令：`npm run serve`
* 后端在终端运行命令：`mvn clean package` (打包)，或 `mvn spring-boot:run`（直接运行）

### 效果图（没有全放上来，但是总体大约就是这个风格）
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)