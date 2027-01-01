#!/usr/bin/env python3
"""Optional authoring tool. Render the checked-in study figures with matplotlib."""
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Circle, FancyBboxPatch, Rectangle, Ellipse, FancyArrowPatch
import numpy as np

OUT = Path(__file__).resolve().parents[2] / "public/media"
plt.rcParams.update({"svg.fonttype":"none", "font.family":"DejaVu Sans",
                     "font.size":10, "axes.spines.top":False, "axes.spines.right":False,
                     "savefig.facecolor":"white"})
INK="#23364d"; BLUE="#2865a0"; TEAL="#167a78"; GOLD="#b46c23"

def save(name, fig):
    fig.tight_layout()
    fig.savefig(OUT / ("study-figure-" + name + ".svg"), bbox_inches="tight", pad_inches=.18)
    path = OUT / ("study-figure-" + name + ".svg")
    path.write_text("\n".join(line.rstrip() for line in path.read_text().splitlines()) + "\n")
    plt.close(fig)

fig,ax=plt.subplots(figsize=(6.5,3.2))
ax.plot([0,6],[4,16],color=BLUE,linewidth=2.5)
ax.fill_between([0,6],[4,16],alpha=.12,color=BLUE)
ax.scatter([0,6],[4,16],color=TEAL,zorder=3)
ax.annotate("u = 4 m/s",(0,4),xytext=(.4,2))
ax.annotate("v = 16 m/s",(6,16),xytext=(4.1,17))
ax.set(xlabel="Time (s)",ylabel="Velocity (m/s)",xlim=(-.3,6.8),ylim=(0,19))
ax.grid(alpha=.2); save("motion",fig)

fig,ax=plt.subplots(figsize=(5.5,3.5))
ax.set_aspect("equal");ax.axis("off")
for r,number in [(0.34,2),(.68,8),(1.02,1)]:
    ax.add_patch(Circle((0,0),r,fill=False,edgecolor=BLUE,linewidth=1.3))
    for a in np.linspace(0,2*np.pi,number,endpoint=False):
        ax.add_patch(Circle((r*np.cos(a),r*np.sin(a)),.045,color=TEAL))
ax.add_patch(Circle((0,0),.18,color=GOLD))
ax.text(1.2,.65,"Sodium · 11 electrons\nShells: 2, 8, 1",color=INK,va="center")
ax.set(xlim=(-1.2,3.05),ylim=(-1.2,1.2));save("atom",fig)

fig,ax=plt.subplots(figsize=(6.5,3.6)); ax.axis("off")
ax.add_patch(FancyBboxPatch((.03,.08),.55,.82,boxstyle="round,pad=.02,rounding_size=.07",facecolor="#e7f3e6",edgecolor=TEAL,linewidth=3))
ax.add_patch(FancyBboxPatch((.07,.12),.47,.74,boxstyle="round,pad=.01,rounding_size=.05",facecolor="none",edgecolor=BLUE))
ax.add_patch(FancyBboxPatch((.24,.24),.25,.5,boxstyle="round,pad=.01,rounding_size=.05",facecolor="#d1e5f5",edgecolor=BLUE))
ax.add_patch(Circle((.15,.58),.065,facecolor="#b9a7df",edgecolor=INK))
for y in [.22,.38,.76]:
    ax.add_patch(Ellipse((.14,y),.10,.045,facecolor="#89b981",edgecolor=TEAL))
for text,xy,y in [("Cell wall",(.58,.78),.84),("Cell membrane",(.54,.68),.68),("Central vacuole",(.49,.48),.48),("Nucleus",(.20,.58),.34),("Chloroplast",(.17,.22),.17)]:
    ax.annotate(text,xy=xy,xytext=(.69,y),arrowprops={"arrowstyle":"-","color":INK},va="center",color=INK)
ax.set(xlim=(0,1.15),ylim=(0,1));save("plant-cell",fig)

fig,ax=plt.subplots(figsize=(5,4))
ax.axhline(0,color=INK);ax.axvline(0,color=INK)
ax.set(xlim=(-4,4),ylim=(-4,4),xlabel="x",ylabel="y",xticks=range(-4,5),yticks=range(-4,5))
ax.grid(alpha=.22)
ax.plot([-3,-3,0],[0,2,2],"--",color=TEAL)
ax.scatter([-3],[2],color=BLUE,zorder=4);ax.annotate("(-3, 2)",(-3,2),xytext=(-2.8,2.7))
for x,y,t in [(2,3,"I"),(-2,3,"II"),(-2,-3,"III"),(2,-3,"IV")]: ax.text(x,y,t,color=BLUE)
save("coordinates",fig)

fig,ax=plt.subplots(figsize=(6,3.3))
x=np.linspace(0,4*np.pi,300)
ax.plot(x,np.sin(x),color=BLUE,linewidth=2);ax.axhline(0,color=INK,linewidth=.8)
ax.annotate("",xy=(np.pi/2,1.14),xytext=(5*np.pi/2,1.14),arrowprops={"arrowstyle":"<->","color":TEAL})
ax.text(1.5*np.pi,1.22,"One wavelength",ha="center",color=TEAL)
ax.set(xlabel="Distance",ylabel="Particle displacement",yticks=[-1,0,1],xticks=[],ylim=(-1.3,1.55))
save("sound",fig)

fig,ax=plt.subplots(figsize=(5.5,3.5))
x=np.linspace(0,10,100)
ax.plot(x,10-x,label="Demand",color=BLUE,linewidth=2)
ax.plot(x,x,label="Supply",color=TEAL,linewidth=2)
ax.scatter([5],[5],color=GOLD,zorder=4)
ax.annotate("Equilibrium",(5,5),xytext=(6,6.5),arrowprops={"arrowstyle":"->","color":INK})
ax.set(xlabel="Quantity",ylabel="Price",xticks=[],yticks=[]);ax.legend(frameon=False)
save("market",fig)

fig,ax=plt.subplots(figsize=(5.5,3.5))
x=np.linspace(-1,5,100)
ax.plot(x,5-x,label="x + y = 5",color=BLUE,linewidth=2)
ax.plot(x,x-1,label="x − y = 1",color=TEAL,linewidth=2)
ax.scatter([3],[2],color=GOLD,zorder=5);ax.annotate("(3, 2)",(3,2),xytext=(3.3,3))
ax.set(xlabel="x",ylabel="y",xlim=(-1,5),ylim=(-2,6));ax.grid(alpha=.2);ax.legend(frameon=False)
save("linear",fig)

fig,ax=plt.subplots(figsize=(5.5,3.5))
ax.bar(["Group A","Group B"],[60,75],color=[BLUE,TEAL])
ax.axhline(70,color=GOLD,linestyle="--",label="Combined mean = 70")
ax.set(ylabel="Mean score",ylim=(0,90))
ax.text(0,62,"n = 10",ha="center");ax.text(1,77,"n = 20",ha="center")
ax.legend(frameon=False);save("weighted-mean",fig)
