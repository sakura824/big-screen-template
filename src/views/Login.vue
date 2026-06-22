<template>
  <div class="login-container">
    <div class="login-content">
      <div class="platform-info">
        <div class="platform-title">
          <div class="title-box">
            <h1>{{ pageTitle }}</h1>
          </div>
        </div>
      </div>

      <el-card class="login-box">
        <div class="login-header">
          <div class="header-text">大屏登录</div>
          <div class="header-decor"></div>
        </div>
        <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form">
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入用户名"
              prefix-icon="el-icon-user"
              clearable
            />
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              prefix-icon="el-icon-lock"
              show-password
              @keyup.enter.native="handleLogin"
            />
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              class="login-button"
              :loading="loading"
              @click="handleLogin"
            >
              登录
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
    <div class="background-effects">
      <div class="floating-particles"></div>
      <div class="grid-overlay"></div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'

export default {
  name: 'Login',
  data() {
    return {
      loginForm: {
        username: 'admin',
        password: '123456'
      },
      loginRules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' }
        ]
      },
      loading: false,
      redirect: undefined
    }
  },
  computed: {
    pageTitle() {
      return process.env.VUE_APP_TITLE || '默认标题'
    }
  },
  created() {
    // 从路由中获取重定向参数
    const { redirect } = this.$route.query
    if (redirect) {
      this.redirect = redirect
    }
  },
  methods: {
    ...mapActions('login', ['login']),
    async handleLogin() {
      try {
        const valid = await this.$refs.loginForm.validate()
        if (!valid) return
        this.loading = true
        await this.login(this.loginForm)
        this.$message.success('登录成功')
        // 使用重定向地址或默认跳转到首页
        const redirectPath = this.redirect || '/'
        this.$router.push(redirectPath).catch(() => {})
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.login-container {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #1a2b3c 0%, #2d4b6e 100%);
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('@/assets/images/login_bg.png') center/cover no-repeat;
    opacity: 0.85;
  }
}

.login-content {
  display: flex;
  gap: 60px;
  z-index: 1;
  position: relative;
}

.platform-info {
  .platform-title {
    margin-bottom: 40px;
    
    .title-box {
      h1 {
        font-size: 52px;
        color: #fff;
        font-weight: 600;
        text-shadow: 0 0 30px rgba(0, 149, 255, 0.8);
        position: relative;

        &::after {
          content: '';
          position: absolute;
          bottom: -15px;
          left: 0;
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #0095ff, transparent);
          border-radius: 2px;
        }
      }
    }
  }
}

.login-box {
  width: 420px;
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.08) !important;
  border: 1px solid rgba(0, 149, 255, 0.3) !important;
  border-radius: 16px !important;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  
  &:hover {
    border-color: rgba(0, 149, 255, 0.5) !important;
    box-shadow: 0 12px 40px rgba(0, 149, 255, 0.15);
  }

  ::v-deep .el-card__body {
    padding: 40px;
  }
  
  .login-header {
    margin-bottom: 40px;
    
    .header-text {
      font-size: 28px;
      color: #fff;
      text-align: center;
      margin-bottom: 15px;
      font-weight: 500;
      letter-spacing: 2px;
      text-shadow: 0 0 20px rgba(0, 149, 255, 0.5);
    }
    
    .header-decor {
      width: 60px;
      height: 3px;
      background: linear-gradient(90deg, #0095ff, #00bfff);
      margin: 0 auto;
      position: relative;
      border-radius: 2px;
      overflow: hidden;
      
      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent);
        animation: shimmer 2s infinite;
      }
    }
  }

  .login-form {
    ::v-deep .el-input__inner {
      height: 50px;
      background: rgba(0, 149, 255, 0.1);
      border: 1px solid rgba(0, 149, 255, 0.2);
      border-radius: 10px;
      color: #fff;
      font-size: 16px;
      transition: all 0.3s ease;
      padding-left: 45px;
      
      &:focus {
        border-color: #0095ff;
        box-shadow: 0 0 20px rgba(0, 149, 255, 0.3);
        background: rgba(0, 149, 255, 0.15);
      }

      &::placeholder {
        color: rgba(255, 255, 255, 0.5);
      }
    }

    ::v-deep .el-input__prefix {
      left: 15px;
      font-size: 18px;
      color: rgba(255, 255, 255, 0.7);
    }
    
    .login-button {
      width: 100%;
      height: 50px;
      background: linear-gradient(45deg, #0066cc, #0095ff);
      border: none;
      font-size: 16px;
      border-radius: 10px;
      transition: all 0.3s ease;
      margin-top: 10px;
      
      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0, 149, 255, 0.3);
        background: linear-gradient(45deg, #0095ff, #00bfff);
      }

      &:active {
        transform: translateY(0);
      }
    }
  }
}

.background-effects {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  pointer-events: none;

  .floating-particles {
    position: absolute;
    width: 100%;
    height: 100%;
    background-image: radial-gradient(circle, rgba(0, 149, 255, 0.1) 1px, transparent 1px);
    background-size: 50px 50px;
  }

  .grid-overlay {
    position: absolute;
    width: 200%;
    height: 200%;
    background-image: linear-gradient(rgba(0, 149, 255, 0.1) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0, 149, 255, 0.1) 1px, transparent 1px);
    background-size: 50px 50px;
    transform: rotate(45deg);
    opacity: 0.3;
  }
}

@keyframes shimmer {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}
</style>
