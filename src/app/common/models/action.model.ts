export class ActionModel {
    icon?: string;
    tooltip?: string;
    severity?: 'success' | 'info' | 'warning' | 'danger' | 'help' | 'primary' | 'secondary' | 'contrast' | null; //màu sắc
    badge?: string;
    label?: string;
    size: 'small' | 'large' = 'small'; //kích cỡ
    type?: string; //delete, edit, view, add
    rounded?: boolean = false; // bo tròn button
    outlined?: boolean = false; //có viền nhưng backgroung trong suốt
    raised?: boolean = false; //làm nổi
    text?: boolean = false; //không viền, không nền
    disabled?: boolean = false; //không hoạt động
    hidden?: boolean = false; //ẩn
}
