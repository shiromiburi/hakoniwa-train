/* === 制作マニフェスト ===
 * 種別: モーション
 * グループ: acro_moves / 移動アクロバット・受け身 / move2
 * モーション一覧:
 *   - acro_sliding, 低姿勢スライディング, false, 1.15
 *   - acro_backflip, バク転回避, false, 1.25
 *   - acro_cartwheel, 側転回避, false, 1.30
 *   - acro_wall_kick, 三角飛び（壁蹴り）, false, 1.35
 *   - acro_ukemi_roll, 着地前転受け身, false, 1.20
 * ルーティング: 上記5種すべて none
 * 必要な武器エントリ: なし
 * 手の形: 標準（指ボーンには触らない）
 * セルフチェック結果:
 *   - [x] 全5モーションで同一ボーンへの c.blend 二重呼び出しなし
 *   - [x] el=0 / 中間 / el=duration で主要ボーン角度を計算し異常値なし:
 *         全5種が el=0, el=duration で基準ポーズと厳密一致。
 *         関節角: 360度宙返り/回転を行う acro_backflip (hips X=-360), acro_cartwheel (hips Z=+360),
 *         acro_ukemi_roll (hips X=+360) は意図的な単軸1回転であり他2軸を0に固定（終了時は0）。
 *         他関節はすべて ±170度以内（最大: acro_backflip rightUpperArm X=-152度, acro_ukemi_roll leftLowerLeg X=+108度）。
 *         除算を使用せず NaN / Infinity 発生なし。
 *   - [x] ループモーションなし（全5種 loop:false）
 *   - [x] ID重複なし（acro_ 接頭辞で一意）
 */
(function(V){
"use strict";

V.registerMotions({ id:'acro_moves', label:'移動アクロバット・受け身', open:true, tab:'move2'}, [
  { id:'acro_sliding', label:'低姿勢スライディング', loop:false, duration:1.15,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var k = tv(el, [[0,0],[0.20,1],[0.78,0.92],[1.15,0]]);
      var fwd = tv(el, [[0.10,0],[0.55,1],[0.88,1],[1.15,0]]);
      b('hips', -38 * k, 18 * k, 0, w);
      b('spine', 28 * k, -14 * k, 0, w);
      b('chest', 18 * k, -10 * k, 0, w);
      b('neck', 6 * k, 0, 0, w);
      b('head', 10 * k, 0, 0, w);
      b('rightUpperArm', -70 + 28 * k, 0, 5 - 30 * k, w);
      b('rightLowerArm', 0, 0, 15 + 16 * k, w);
      b('leftUpperArm', -72 - 22 * k, 0, -6 + 24 * k, w);
      b('leftLowerArm', 0, 0, -14 - 44 * k, w);
      b('leftUpperLeg', -52 * k, 0, 0, w);
      b('leftLowerLeg', 2, 0, 0, w);
      b('leftFoot', 18 * k, 0, 0, w);
      b('rightUpperLeg', -24 * k, 0, -14 * k, w);
      b('rightLowerLeg', 2 + 96 * k, 0, 0, w);
      b('rightFoot', 16 * k, 0, 0, w);
      if (hips){
        hips.obj.position.y += -0.26 * k * w;
        hips.obj.position.z += 0.58 * fwd * w;
      }
    }},

  { id:'acro_backflip', label:'バク転回避', loop:false, duration:1.25,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.18,1],[0.28,0]]);
      var air  = tv(el, [[0.22,0],[0.40,1],[0.76,1],[0.90,0]]);
      var land = tv(el, [[0.84,0],[0.98,1],[1.25,0]]);
      var flipX = (el < 0.86) ? tv(el, [[0.24,0],[0.86,1]]) * -360.0 : 0.0;
      b('hips', flipX + 12 * prep + 10 * land, 0, 0, w);
      b('spine', 18 * prep - 18 * air + 16 * land, 0, 0, w);
      b('chest', 14 * prep - 14 * air + 12 * land, 0, 0, w);
      b('neck', -6 * prep - 6 * air, 0, 0, w);
      b('head', -10 * prep - 10 * air + 6 * land, 0, 0, w);
      b('rightUpperArm', -70 + 36 * prep - 82 * air - 12 * land, 0, 5 - 12 * air, w);
      b('rightLowerArm', 0, 0, 15 + 32 * prep - 8 * air + 46 * land, w);
      b('leftUpperArm', -72 + 36 * prep - 80 * air - 12 * land, 0, -6 + 12 * air, w);
      b('leftLowerArm', 0, 0, -14 - 32 * prep + 8 * air - 46 * land, w);
      b('leftUpperLeg', -32 * prep - 14 * air - 26 * land, 0, 0, w);
      b('rightUpperLeg', -32 * prep - 14 * air - 26 * land, 0, 0, w);
      b('leftLowerLeg', 2 + 56 * prep + 36 * air + 46 * land, 0, 0, w);
      b('rightLowerLeg', 2 + 56 * prep + 36 * air + 46 * land, 0, 0, w);
      b('leftFoot', -20 * prep + 24 * air - 16 * land, 0, 0, w);
      b('rightFoot', -20 * prep + 24 * air - 16 * land, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.09 * prep + 0.28 * air - 0.08 * land) * w;
        hips.obj.position.z += -0.48 * tv(el, [[0.22,0],[0.88,1],[1.25,0]]) * w;
      }
    }},

  { id:'acro_cartwheel', label:'側転回避', loop:false, duration:1.30,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var prep = tv(el, [[0,0],[0.18,1],[0.28,0]]);
      var air  = tv(el, [[0.22,0],[0.42,1],[0.78,1],[0.94,0]]);
      var land = tv(el, [[0.88,0],[1.02,1],[1.30,0]]);
      var flipZ = (el < 0.88) ? tv(el, [[0.24,0],[0.88,1]]) * 360.0 : 0.0;
      b('hips', 0, 0, flipZ, w);
      b('spine', 10 * prep + 10 * land, 0, 12 * prep, w);
      b('chest', 8 * prep + 8 * land, 0, 8 * prep, w);
      b('head', -6 * prep - 8 * air, 0, 0, w);
      b('rightUpperArm', -70 - 65 * air, 0, 5 - 38 * air, w);
      b('rightLowerArm', 0, 0, 15 + 24 * prep - 10 * air + 30 * land, w);
      b('leftUpperArm', -72 - 65 * air, 0, -6 + 38 * air, w);
      b('leftLowerArm', 0, 0, -14 - 24 * prep + 10 * air - 30 * land, w);
      b('leftUpperLeg', -24 * prep - 22 * land, 0, 38 * air, w);
      b('rightUpperLeg', -24 * prep - 22 * land, 0, -38 * air, w);
      b('leftLowerLeg', 2 + 42 * prep + 38 * land, 0, 0, w);
      b('rightLowerLeg', 2 + 42 * prep + 38 * land, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.07 * prep + 0.24 * air - 0.07 * land) * w;
        hips.obj.position.x += 0.56 * tv(el, [[0.22,0],[0.90,1],[1.30,0]]) * w;
      }
    }},

  { id:'acro_wall_kick', label:'三角飛び（壁蹴り）', loop:false, duration:1.35,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var leap1 = tv(el, [[0,0],[0.26,1],[0.48,0]]);
      var wall  = tv(el, [[0.32,0],[0.48,1],[0.64,0]]);
      var leap2 = tv(el, [[0.54,0],[0.82,1],[1.06,0.4],[1.35,0]]);
      var land  = tv(el, [[0.98,0],[1.12,1],[1.35,0]]);
      b('hips', 6 * leap1 - 8 * wall + 12 * leap2 + 10 * land, -14 * wall + 26 * leap2, -20 * wall + 8 * leap2, w);
      b('spine', 10 * leap1 + 16 * leap2 + 14 * land, 10 * wall - 14 * leap2, 16 * wall, w);
      b('chest', 8 * leap1 + 12 * leap2 + 10 * land, 8 * wall - 10 * leap2, 12 * wall, w);
      b('head', -6 * leap1 - 8 * leap2, -14 * wall - 12 * leap2, 0, w);
      b('rightUpperArm', -70 - 34 * leap1 - 44 * leap2, 0, 5 - 32 * wall - 16 * leap2, w);
      b('rightLowerArm', 0, 0, 15 + 48 * (leap1 + wall) + 64 * leap2, w);
      b('leftUpperArm', -72 - 34 * leap1 - 24 * leap2, 0, -6 + 28 * wall + 32 * leap2, w);
      b('leftLowerArm', 0, 0, -14 - 48 * (leap1 + wall) - 44 * leap2, w);
      b('leftUpperLeg', -24 * leap1 - 56 * wall - 12 * leap2 - 26 * land, 0, 18 * wall, w);
      b('rightUpperLeg', -16 * leap1 - 16 * wall - 32 * leap2 - 26 * land, 0, 0, w);
      b('leftLowerLeg', 2 + 44 * leap1 + 84 * wall + 28 * leap2 + 44 * land, 0, 0, w);
      b('rightLowerLeg', 2 + 30 * leap1 + 36 * wall + 56 * leap2 + 44 * land, 0, 0, w);
      if (hips){
        hips.obj.position.y += (0.20 * leap1 + 0.16 * wall + 0.30 * leap2 - 0.08 * land) * w;
        hips.obj.position.x += (0.28 * tv(el, [[0,0],[0.48,1],[0.98,0]]) - 0.16 * leap2) * w;
        hips.obj.position.z += 0.38 * tv(el, [[0.48,0],[0.98,1],[1.35,0]]) * w;
      }
    }},

  { id:'acro_ukemi_roll', label:'着地前転受け身', loop:false, duration:1.20,
    fn:function(el, w, c){
      var b = c.blend, tv = c.trackVal, hips = c.bones.hips;
      var tuck = tv(el, [[0,0],[0.18,1],[0.72,1],[0.92,0]]);
      var land = tv(el, [[0.80,0],[0.96,1],[1.20,0]]);
      var rollX = (el < 0.78) ? tv(el, [[0.18,0],[0.78,1]]) * 360.0 : 0.0;
      b('hips', rollX + 10 * land, 0, 0, w);
      b('spine', 32 * tuck + 12 * land, 0, 0, w);
      b('chest', 24 * tuck + 10 * land, 0, 0, w);
      b('neck', 12 * tuck, 0, 0, w);
      b('head', 18 * tuck + 4 * land, 0, 0, w);
      b('rightUpperArm', -70 - 38 * tuck - 18 * land, -20 * tuck, 5 + 22 * tuck - 14 * land, w);
      b('rightLowerArm', 0, 0, 15 + 88 * tuck + 52 * land, w);
      b('leftUpperArm', -72 - 38 * tuck - 18 * land, 20 * tuck, -6 - 22 * tuck + 14 * land, w);
      b('leftLowerArm', 0, 0, -14 - 88 * tuck - 52 * land, w);
      b('leftUpperLeg', -64 * tuck - 24 * land, 0, 0, w);
      b('rightUpperLeg', -64 * tuck - 24 * land, 0, 0, w);
      b('leftLowerLeg', 2 + 106 * tuck + 42 * land, 0, 0, w);
      b('rightLowerLeg', 2 + 106 * tuck + 42 * land, 0, 0, w);
      if (hips){
        hips.obj.position.y += (-0.14 * tuck - 0.07 * land) * w;
        hips.obj.position.z += 0.48 * tv(el, [[0.10,0],[0.78,1],[1.20,0]]) * w;
      }
    }}
]);

})(window.VRMViewer = window.VRMViewer || {});
