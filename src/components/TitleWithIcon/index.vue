<template>
  <div class="common-title">
    <img class="title-icon" src="@/assets/images/text_title_icon.png" alt="">
    <span>{{ title }}</span>
  </div>
</template>

<script>
export default {
  name: 'TitleWithIcon',
  props: {
    title: {
      type: String,
      required: true
    }
  }
}
</script>

<style lang="scss" scoped>
.common-title {
  display: flex;
  align-items: center;
  color: #03347E;
  font-weight: bold;
  font-size: 20px;
  margin-bottom: 10px;
  .title-icon {
    width: 18px;
    height: 18px;
    margin-right: 8px;
  }
}
</style>
