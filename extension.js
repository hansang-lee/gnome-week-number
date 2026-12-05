import Clutter from 'gi://Clutter';
import GLib from 'gi://GLib';
import GnomeDesktop from 'gi://GnomeDesktop?version=4.0';
import St from 'gi://St';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';

export default class WeekNumberExtension extends Extension {
    enable() {
        this._indicator = new PanelMenu.Button(0.0, this.metadata.name, true);
        this._indicator.reactive = false;
        this._indicator.can_focus = false;

        const box = new St.BoxLayout({style_class: 'panel-status-menu-box'});
        const label = new St.Label({y_align: Clutter.ActorAlign.CENTER, y_expand: true});
        box.add_child(label);
        this._indicator.add_child(box);
        this._indicator.label_actor = label;

        this._clock = new GnomeDesktop.WallClock({time_only: true});
        const updateLabel = () => {
            // %G is the ISO week-year, which can differ from the calendar year.
            const text = GLib.DateTime.new_now(this._clock.timezone).format('%G W%V');
            if (label.text !== text)
                label.text = text;
        };
        this._clock.connectObject('notify::clock', updateLabel,
            'notify::timezone', updateLabel, this._indicator);
        updateLabel();
        Main.panel.addToStatusArea(this.uuid, this._indicator, 0, 'right');
    }

    disable() {
        this._indicator?.destroy();
        this._indicator = null;
        this._clock = null;
    }
}
