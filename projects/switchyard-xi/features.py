import pandas as pd
from pathlib import Path

def engineer(raw):
    x=raw.copy()
    x['date']=pd.to_datetime(x['date'],utc=True).dt.normalize()
    if x[['team','game','date']].isna().any().any(): raise ValueError('Missing identifiers')
    event=x.event.str.lower()
    p=event.eq('pass')
    success=x.success.eq(1)
    shot=event.eq('shot')
    carry=event.eq('carry')
    win=event.isin(['recovery','interception'])
    wide=(x.y-50).abs()>27
    gain=x.end_x-x.x
    metrics=dict(
        central_finish=((x.y-50).abs()<14).where(shot),
        box_attempt=(x.x>=83).where(shot),
        dangerous_recovery=(x.x>=67).where(win),
        press_escape=(success&(gain>10)).where(p&(x.x<35)),
        line_break=(success&(gain>=18)).where(p),
        far_switch=(success&((x.end_y-x.y).abs()>=40)).where(p),
        halfspace_entry=(success&(x.end_x>=67)&(x.x<67)&(x.end_y-50).abs().between(10,26)).where(p),
        wide_cutback=(success&(gain<0)&((x.end_y-50).abs()<=18)).where(p&wide&(x.x>80)),
        carry_through=(gain>12).where(carry),
        final_third_retention=success.where(p&(x.x>=67))
    )
    values=pd.DataFrame(metrics,index=x.index,dtype=float)
    group=['team','game','date']
    by_game=values.groupby([x[i] for i in group]).mean().reset_index()
    # One record per date in each team's reference history. This excludes doubleheaders on the target day.
    daily=by_game.groupby(['team','date'])[list(metrics)].mean().sort_index()
    hist=daily.groupby(level=0).shift(1)
    parts=[]
    for count in (3,10,25):
        rolling=hist.groupby(level=0).transform(lambda v:v.rolling(count,min_periods=1).mean())
        parts.append(rolling.add_suffix(f'_last_{count}_days_played'))
    return by_game[group].merge(pd.concat(parts,axis=1).reset_index(),on=['team','date'],validate='many_to_one')

if __name__=='__main__':
    import sys
    result=engineer(pd.read_csv(sys.argv[1]))
    result.to_csv('features.csv',index=False,mode='x')
