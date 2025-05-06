<template>
  <div class="number-static-display">
    <el-row class="number-static">
      <el-col :span="4">
        <el-statistic 
          title="男性员工数量" 
          :value="statistics.male || 0"
          :animation="true"
          animationDuration="2000"
        />
      </el-col>
      <el-col :span="4">
        <el-statistic 
          title="女性员工数量" 
          :value="statistics.female || 0"
          :animation="true"
          animationDuration="2000"
        />
      </el-col>
      <el-col :span="4">
        <el-statistic 
          title="班主任数量" 
          :value="statistics.head_teacher || 0"
          :animation="true"
          animationDuration="2000"
        />
      </el-col>
      <el-col :span="4">
        <el-statistic 
          title="讲师数量" 
          :value="statistics.lecturer || 0"
          :animation="true"
          animationDuration="2000"
        />
      </el-col>
      <el-col :span="4">
        <el-statistic
          title="学工主管数量" 
          :value="statistics.student_supervisor || 0"
          :animation="true"
          animationDuration="2000"
        />
      </el-col>
      <el-col :span="4">
        <el-statistic 
          title="教研主管数量"
          :value="statistics.teaching_research_supervisor || 0"
          :animation="true"
          animationDuration="2000"
        />
      </el-col>
    </el-row>
  </div>
  <div class="image-static-display">
    <el-row class="image-static" :gutter="20">
      <el-col :span="12">
        <div class="grid-content" ref="genderChart" style="height: 330px; width: 95%;"></div>
      </el-col>
      <el-col :span="12">
        <div class="grid-content" ref="professionChart" style="height: 330px; width: 95%;"></div>
      </el-col>
    </el-row>
  </div>
</template>
  
<script setup>
import { ref, computed, onMounted } from 'vue';
import * as echarts from 'echarts';
import staffApi from '@/api/staff.js';
import { genderMap, professionMap } from '@/utils/dictionary'

const allStaff = ref([]);
const genderChart = ref(null);
const professionChart = ref(null);

const statistics = computed(() => {
  if (!allStaff.value.length) return {};
  
  return {
    male: allStaff.value.filter(s => s.gender === 'male').length,
    female: allStaff.value.filter(s => s.gender === 'female').length,
    head_teacher: allStaff.value.filter(s => s.profession === 'head_teacher').length,
    lecturer: allStaff.value.filter(s => s.profession === 'lecturer').length,
    student_supervisor: allStaff.value.filter(s => s.profession === 'student_supervisor').length,
    teaching_research_supervisor: allStaff.value.filter(s => s.profession === 'teaching_research_supervisor').length
  };
});

const fetchDataAndRenderCharts = async () => {
  try {
    allStaff.value = await staffApi.getAllStaff();
    
    renderGenderChart();
    renderProfessionChart();
  } catch (error) {
    console.error('获取员工数据失败:', error);
  }
};

const renderGenderChart = () => {
  const genderData = allStaff.value.reduce((acc, staff) => {
    const genderText = genderMap[staff.gender] || '未知';
    acc[genderText] = (acc[genderText] || 0) + 1;
    return acc;
  }, {});

  const chart = echarts.init(genderChart.value);
  const option = {
    title: {
      text: '员工性别统计',
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      data: Object.keys(genderData)
    },
    series: [
      {
        name: '性别统计',
        type: 'pie',
        radius: ['50%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: '18',
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: Object.entries(genderData).map(([name, value]) => ({
          name,
          value
        }))
      }
    ]
  };
  chart.setOption(option);
  
  window.addEventListener('resize', () => chart.resize());
};

const renderProfessionChart = () => {
  const professionData = allStaff.value.reduce((acc, staff) => {
    const professionText = professionMap[staff.profession] || '未知职业';
    acc[professionText] = (acc[professionText] || 0) + 1;
    return acc;
  }, {});

  const chart = echarts.init(professionChart.value);
  const option = {
    title: {
      text: '员工职位统计',
      left: 'center'
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: Object.keys(professionData),
      axisLabel: {
        rotate: 30 // 如果职业名称较长可以旋转
      }
    },
    yAxis: {
      type: 'value',
      name: '人数'
    },
    series: [
      {
        name: '职位统计',
        type: 'bar',
        data: Object.entries(professionData).map(([name, value]) => ({
          name,
          value,
          itemStyle: {
            color: function(params) {
              // 自定义颜色
              const colorList = ['#c23531','#2f4554','#61a0a8','#d48265','#91c7ae'];
              return colorList[params.dataIndex % colorList.length];
            }
          }
        })),
        showBackground: true,
        backgroundStyle: {
          color: 'rgba(180, 180, 180, 0.2)'
        }
      }
    ]
  };
  chart.setOption(option);
  
  window.addEventListener('resize', () => chart.resize());
};

onMounted(fetchDataAndRenderCharts);
</script>

<style scoped>
.number-static {
  background-color: rgba(255, 255, 255, 0.700);
  overflow: hidden;
  padding: 2%;
  border-radius: 12px;
  transition: all 0.4s;
  box-shadow: 0 5px 5px 0 rgb(224, 224, 224);
}

.number-static:hover {
  background-color: white;
  box-shadow: 0 8px 8px 0 rgb(224, 224, 224);
  transform: translate(0, -3px);
}

.el-col {
  text-align: center;
  border-radius: 12px;
}

.image-static {
  margin-top: 2%;
}

.grid-content {
  display: flex;
  flex-direction: row;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.700);
  overflow: hidden;
  padding: 2%;
  min-height: 36px;
  border-radius: 12px;
  transition: all 0.4s;
  box-shadow: 0 5px 5px 0 rgb(224, 224, 224);
}

.grid-content:hover {
  background-color: white;
  box-shadow: 0 8px 8px 0 rgb(224, 224, 224);
  transform: translate(0, -3px);
}
</style>