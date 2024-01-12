export const setDefaultInputFilter = (title: string) => {
  return {
    title: title,
    type: 0
  };
};

export const setDefaultSelectFilter = (title: string, label: string, value: string, data: any) => {
  return {
    title: title,
    data: data,
    label: label,
    value: value,
    type: 1
  };
};

export const setDefaultSelectApiFilter = (title: string, label: string, value: string) => {
  return {
    title: title,
    data: null,
    label: label,
    value: value,
    type: 1
  };
};

export const getState = () => {
  return [
    {
      pkId: 0,
      name: 'غیرفعال'
    },
    {
      pkId: 1,
      name: 'فعال'
    }
  ];
};