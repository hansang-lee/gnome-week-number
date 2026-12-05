# Week Number

GNOME 상단 바에 현재 ISO 주차를 `2026 W49` 형식으로 표시하는 확장입니다. 지원 버전은 GNOME Shell 46입니다.

## 재설치

이 폴더에서 설치 ZIP을 등록합니다.

```bash
gnome-extensions install week-number@local.shell-extension.zip
```

로그아웃 후 다시 로그인한 뒤 확장을 켭니다.

```bash
gnome-extensions enable week-number@local
```

날짜 옆에 표시하려면 Top Bar Organizer에서 **Week Number**를 가운데 상자로 옮겨 **Date Menu** 앞에 두면 됩니다.

## 코드 수정 후 ZIP 다시 만들기

```bash
gnome-extensions pack --force .
```
